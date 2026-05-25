import "./providerdashboard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShowServices } from "../shared/show-services/show-services.jsx";
import { ActiveOrders } from "../shared/activeorders/active-orders.jsx";
import { RequestService } from "../shared/request-service/request-service.jsx";
import { servicesService } from "../../../services/services-service.jsx";
import { CreateService } from "../shared/create-service/create-service.jsx";
import { jwtDecode } from "jwt-decode";
import { getAuthToken } from "../../../helpers/auth.jsx";

/** Decode the provider's numeric ID from the JWT */
const getProviderIdFromToken = () => {
  const token = getAuthToken();
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    // .NET JwtSecurityTokenHandler maps ClaimTypes.NameIdentifier → "nameid"
    return (
      decoded.nameid ||
      decoded[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ] ||
      decoded.sub ||
      null
    );
  } catch {
    return null;
  }
};

export const ProviderDashboard = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState("dashboard");
  const [selectedService, setSelectedService] = useState(null);
  const [providerId] = useState(() => getProviderIdFromToken());

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      // ── Step 1: Get all services belonging to this provider ──────────
      const providerServices = await servicesService.getProviderServices();
      const servicesArray = Array.isArray(providerServices)
        ? providerServices
        : [];
      setServices(servicesArray);

      // ── Step 2: For each service, fetch its orders ───────────────────
      // Collect all orders, tagging each with its serviceId so
      // Accept / Reject buttons can send both params to the backend
      let allOrders = [];

      for (const svc of servicesArray) {
        try {
          const svcOrders = await servicesService.getOrdersByServiceId(svc.id);
          if (Array.isArray(svcOrders) && svcOrders.length > 0) {
            const tagged = svcOrders.map((o) => ({
              id: o.id,
              serviceId: svc.id,
              clientId: o.clientId,
              customerName: o.clientName || "Client",
              serviceTitle: o.serviceTitle || svc.title,
              status: o.status ?? "Pending",
              deadline: o.deadline,
            }));
            allOrders = [...allOrders, ...tagged];
          }
        } catch {
          // This service has no orders yet — that's fine, skip it
        }
      }

      setOrders(allOrders);
    } catch (err) {
      console.error("Dashboard fetch error:", err?.response?.data || err);
      setError(
        err?.response?.data?.message ||
          "Failed to load dashboard. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Derived order buckets ────────────────────────────────────────────────
  const pendingOrders = orders.filter((o) => o.status === "Pending");
  const activeOrders = orders.filter(
    (o) => o.status === "Accepted" || o.status === "InProgress"
  );
  const completedOrders = orders.filter((o) => o.status === "Completed");

  // ── Compute stats from real order data ──────────────────────────────────
  const totalEarnings = services
    .filter((s) =>
      completedOrders.some((o) => o.serviceId === s.id)
    )
    .reduce((sum, s) => {
      const count = completedOrders.filter(
        (o) => o.serviceId === s.id
      ).length;
      return sum + Number(s.price || 0) * count;
    }, 0);

  // ── Order actions ────────────────────────────────────────────────────────
  const handleAccept = async (orderId, serviceId) => {
    try {
      await servicesService.acceptOrder(orderId, serviceId);
      fetchDashboard();
    } catch (err) {
      console.error("Accept error:", err?.response?.data || err);
    }
  };

  const handleReject = async (orderId, serviceId) => {
    try {
      await servicesService.rejectOrder(orderId, serviceId);
      fetchDashboard();
    } catch (err) {
      console.error("Reject error:", err?.response?.data || err);
    }
  };

  const handleComplete = async (orderId) => {
    try {
      await servicesService.completeOrder(orderId);
      fetchDashboard();
    } catch (err) {
      console.error("Complete error:", err?.response?.data || err);
    }
  };

  // ── Service actions ──────────────────────────────────────────────────────
  const handleCreateService = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("categoryId", data.categoryId);
      formData.append("price", data.price);
      formData.append("durationInDays", data.duration);
      formData.append("serviceProviderId", providerId);
      if (data.image) {
        formData.append("imageUrl", data.image);
      }
      await servicesService.createService(formData);
      fetchDashboard();
      setView("services");
    } catch (err) {
      console.error("Create service error:", err?.response?.data || err);
    }
  };

  const handleDeleteService = async (id) => {
    try {
      await servicesService.deleteService(id);
      fetchDashboard();
    } catch (err) {
      console.error("Delete service error:", err?.response?.data || err);
    }
  };

  const handleUpdateService = async (formData, id) => {
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        categoryId: Number(formData.categoryId),
        price: Number(formData.price),
        durationInDays: Number(formData.duration),
        serviceProviderId: Number(providerId),
      };
      await servicesService.updateService(id, payload);
      fetchDashboard();
      setView("services");
    } catch (err) {
      console.error("Update service error:", err?.response?.data || err);
    }
  };

  // ── Navigate to provider chat with a specific client ────────────────────
  const openChat = (clientId) => {
    navigate(`/provider-chat?clientId=${clientId}`);
  };

  // ── Loading / Error states ───────────────────────────────────────────────
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            border: "4px solid #e5e7eb",
            borderTop: "4px solid #6366f1",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <p style={{ color: "#6b7280" }}>Loading your dashboard…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          gap: "16px",
        }}
      >
        <p style={{ color: "#ef4444", fontWeight: 600 }}>{error}</p>
        <button
          className="btn"
          onClick={fetchDashboard}
          style={{ padding: "10px 24px" }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="title">
        <div className="text">
          <h1>Dashboard</h1>
          <p>Welcome back. Here is a snapshot of your activity</p>
        </div>
        <div className="header-actions" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button className="btn" onClick={() => setView("create")}>
            + Create Service
          </button>
          <button className="btn" onClick={() => setView("services")}>
            My Services ({services.length})
          </button>
          <button className="btn" onClick={() => setView("dashboard")}>
            Overview
          </button>
          <button
            className="btn"
            style={{ background: "#6366f1" }}
            onClick={() => navigate("/provider-chat")}
          >
            💬 Messages
          </button>
        </div>
      </div>

      {/* ── Stats Row ───────────────────────────────────────────────────── */}
      <div className="your-activity">
        <ul>
          <li>
            <div className="earnings">
              <h4>EARNINGS</h4>
              <p>${totalEarnings.toFixed(2)}</p>
              <span>{completedOrders.length} completed orders</span>
            </div>
          </li>
          <li>
            <div className="active-orders">
              <h4>ACTIVE ORDERS</h4>
              <p>{activeOrders.length}</p>
              <span>{pendingOrders.length} pending requests</span>
            </div>
          </li>
          <li>
            <div className="avg-rating">
              <h4>MY SERVICES</h4>
              <p>{services.length}</p>
              <span>{orders.length} total orders</span>
            </div>
          </li>
        </ul>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div className="bottom-section">
        {view === "dashboard" && (
          <>
            {orders.length === 0 && services.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#6b7280",
                }}
              >
                <h3 style={{ marginBottom: 8 }}>No services yet</h3>
                <p>Create your first service to start receiving orders.</p>
                <button
                  className="btn"
                  style={{ marginTop: 16 }}
                  onClick={() => setView("create")}
                >
                  + Create Service
                </button>
              </div>
            ) : orders.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#6b7280",
                }}
              >
                <h3 style={{ marginBottom: 8 }}>No orders yet</h3>
                <p>
                  You have {services.length} service(s). Orders will appear
                  here when clients place them.
                </p>
              </div>
            ) : (
              <>
                <ActiveOrders
                  orders={orders}
                  activeOrders={activeOrders}
                  pendingOrders={pendingOrders}
                  completedOrders={completedOrders}
                  handleAccept={handleAccept}
                  handleReject={handleReject}
                  handleComplete={handleComplete}
                  onChat={openChat}
                />
                <RequestService
                  pendingOrders={pendingOrders}
                  handleAccept={handleAccept}
                  handleReject={handleReject}
                />
              </>
            )}
          </>
        )}

        {view === "services" && (
          <ShowServices
            services={services}
            onEdit={(service) => {
              setSelectedService(service);
              setView("edit");
            }}
            onDelete={handleDeleteService}
          />
        )}

        {view === "edit" && (
          <CreateService
            initialData={selectedService}
            onSubmit={handleUpdateService}
          />
        )}

        {view === "create" && (
          <CreateService onSubmit={handleCreateService} />
        )}
      </div>
    </>
  );
};