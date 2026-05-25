import { useState } from "react";
import { Link } from "react-router-dom";

export const ActiveOrders = ({
  orders,
  activeOrders,
  pendingOrders,
  completedOrders,
  handleAccept,
  handleReject,
  handleComplete,
  onChat,
}) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filterOrders = orders?.filter((order) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Pending") return order.status === "Pending";
    if (activeFilter === "InProgress") return order.status === "InProgress" || order.status === "Accepted";
    if (activeFilter === "Completed") return order.status === "Completed";
    return false;
  });

  return (
    <>

   <div className="active-orders-section">

  <div className="section-header">
    <h2>Active Orders</h2>

    <Link to="/ProviderServices">
      View All
    </Link>

  </div>
  <div className="services-header">
    <ul>
      <li><button className={`services-element ${activeFilter === "All" ? "active" : ""}`}
                  onClick={() => setActiveFilter("All")}> All ({orders.length})</button></li>

     <li><button className={`services-element ${activeFilter === "Pending" ? "active" : ""}`}
                  onClick ={() => setActiveFilter("Pending")}> Pending ({pendingOrders.length})</button></li>

    <li><button className={`services-element ${activeFilter === "InProgress" ? "active" : ""}`}
                  onClick={() => setActiveFilter("InProgress")}> In Progress ({activeOrders.length})</button></li>

     <li><button className={`services-element ${activeFilter === "Completed" ? "active" : ""}`}
                  onClick ={() => setActiveFilter("Completed")}> Completed ({completedOrders.length})</button></li>
      
    </ul>
  </div>

  {filterOrders.map((order) => {
    return (
      <div className="order-card" key={order.id}>

        <div className="avatar purple-light">
          {order.customerName?.charAt(0)}
        </div>

        <div className="order-info">
          <h3>{order.serviceTitle}</h3>
          <p>Client: {order.customerName}</p>
        </div>

        <div className="order-right">
          <span className="status">{order.status}</span>

          {order.status === "Pending" && (
            <div className="request-buttons">
              <button className="accept-btn" onClick={() => handleAccept(order.id, order.serviceId)}>Accept</button>
              <button className="decline-btn" onClick={() => handleReject(order.id, order.serviceId)}>Decline</button>
            </div>
          )}

          {(order.status === "Accepted" || order.status === "InProgress") && (
            <button className="complete-btn" onClick={() => handleComplete(order.id)}>Complete</button>
          )}

          {onChat && order.clientId && (
            <button
              className="chat-btn"
              onClick={() => onChat(order.clientId)}
              title="Chat with client"
            >
              💬 Chat
            </button>
          )}
        </div>

      </div>
    );
  })}
  </div>
  </>
  );
};