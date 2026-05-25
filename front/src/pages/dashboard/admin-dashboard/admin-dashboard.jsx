import "./admin-dashboard.css";
import { Link } from "react-router-dom";
import { FaUsers, FaUserTie } from "react-icons/fa";
import { FaCheckCircle, FaTimesCircle, FaInfoCircle } from "react-icons/fa";
import { PendingProvider } from "../shared/pending-provider/pending-provider.jsx";
import { useEffect, useState } from "react";
import { adminService } from "../../../services/admin-service.jsx";
import { ServiceApprovals } from "../shared/service-approvals/service-approvals.jsx";


export const AdminDashboard = () => {
  const [queueCount, setQueueCount] = useState(0);
   const [stats, setStats] = useState({
      providersCount:0,
      serviceCount:0,
      pendingProviders:0,
      pendingServices:0,
      showing:0,
      totalRequests:0,
   });

   const [activeTab , setActiveTab] = useState ("providers");

   useEffect(() =>{
      loadDashboardStats();
   },[]);

   const loadDashboardStats = async () =>{
      try{
          const providersCount = await adminService.getProviderCount();
          const serviceCount = await adminService.getServiceCount();
          const pendingProviders = await adminService.getPendingProviders();
          const pendingServices = await adminService.getPendingServices();

          setStats(prev => ({
             ...prev,
             providersCount,
             serviceCount,
             pendingProviders : pendingProviders.length,
             pendingServices : pendingServices.length
          }));
      } catch(error){
         console.log(error);
      }
   };

  return (
    <>
     

      {/* HEADER */}
      <div className="dashboard-header">

  {/* LEFT */}
  <div className="header-left">
    <h1>Approvals Queue</h1>

    <p>
      Manage new provider registrations and service post
      submissions for the marketplace.
    </p>
  </div>

  {/* RIGHT */}
  <div className="header-right">

    <div className="providers-card">
      <div className="card-icon provider-icon">
         <FaUserTie />
      </div>
      <h4>SERVICE PROVIDERS</h4>
      <p>{stats.providersCount}</p>
      <span>Active Accounts</span>
    </div>

    <div className="providers-card">
      <div className="card-icon client-icon">
         <FaUsers />
      </div>
      <h4>SERVICES</h4>
      <p>{stats.serviceCount}</p>
      <span>Registered Services</span>
    </div>

  </div>

</div>

      {/* TABS */}
      <div className="tabs">
        <div className={`tab ${activeTab === "providers" ? "active" : ""}`}
            onClick={() => setActiveTab("providers")}>
          <span>Pending Providers</span>
          <span className="count">{stats.pendingProviders}</span>
        </div>

        <div className={`tab ${activeTab === "services" ? "active" : ""}`}
           onClick={() => setActiveTab("services")}>
          <span>Service Approvals</span>
          <span className="count">{queueCount}</span>
        </div>
      </div>

   {activeTab === "providers" && <PendingProvider />}
   {activeTab === "services" && <ServiceApprovals onCountChange={setQueueCount} />}
    </>
  );
};