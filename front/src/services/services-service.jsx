import apiClient from "../api/api.client";
import { jwtDecode } from "jwt-decode";
import { getAuthToken } from "../helpers/auth.jsx";

/**
 * Returns the numeric provider ID from the stored JWT token.
 * The JWT uses ClaimTypes.NameIdentifier which maps to "nameid" in the decoded payload.
 */
const getProviderIdFromToken = () => {
  const token = getAuthToken();
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    // ClaimTypes.NameIdentifier serializes as "nameid" in jwt-decode
    return decoded.nameid || decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || null;
  } catch {
    return null;
  }
};

class ServicesService {

  // Get All Categories (public)
  getCategories() {
    return apiClient
      .get("/Category")
      .then((res) => res.data);
  }

  // Get All Approved Services (public endpoint, no auth required)
  getServices() {
    return apiClient
      .get("/Service/services")
      .then((res) => res.data);
  }

  // Get category with services
  getCategoryWithServices(categoryId) {
    if (categoryId) {
      return apiClient
        .get(`/Category/${categoryId}/with-services`)
        .then((res) => res.data);
    }
    return apiClient
      .get("/Category/with-services")
      .then((res) => res.data);
  }

  // Get services for the currently logged-in provider
  getProviderServices() {
    const providerId = getProviderIdFromToken();
    return apiClient
      .get(`/Provider/GetServiceByProviderId?Id=${providerId}`)
      .then((res) => res.data);
  }

  // Create service — sends multipart/form-data (backend uses [FromForm])
  createService(data) {
    return apiClient
      .post("/Provider/CreateService", data, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data);
  }

  // Update service — sends JSON (backend uses [FromBody])
  updateService(serviceId, data) {
    return apiClient
      .put(`/Provider/UpdateService?serviceId=${serviceId}`, data, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => res.data);
  }

  // Delete service — serviceId must be a query param
  deleteService(id) {
    return apiClient
      .delete(`/Provider/DeleteService?serviceId=${id}`)
      .then((res) => res.data);
  }

  // Get orders for a given service
  getOrdersByServiceId(serviceId) {
    return apiClient
      .get(`/Order/GetOrdersByServiceId/${serviceId}`)
      .then((res) => res.data);
  }

  // Accept an order — requires BOTH serviceId and orderId
  acceptOrder(orderId, serviceId) {
    return apiClient
      .put(`/Provider/AcceptOrder?serviceId=${serviceId}&orderId=${orderId}`)
      .then((res) => res.data);
  }

  // Reject an order — requires BOTH serviceId and orderId
  rejectOrder(orderId, serviceId) {
    return apiClient
      .put(`/Provider/RejectOrder?serviceId=${serviceId}&orderId=${orderId}`)
      .then((res) => res.data);
  }

  // Complete an order — endpoint is in OrderController, not ProviderController
  completeOrder(orderId) {
    return apiClient
      .put(`/Order/CompleteOrder/${orderId}`)
      .then((res) => res.data);
  }
}

export const servicesService = new ServicesService();