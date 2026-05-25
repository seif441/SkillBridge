export const RequestService = ({
  pendingOrders,
  handleAccept,
  handleReject,
}) => {
  return (
    <>
   <div className="requests-section">

    <div className="request-header">

      <h2>New Requests</h2>

      <div className="new-badge">
        {pendingOrders.length} NEW
      </div>

    </div>

    {pendingOrders.map((order) =>{
        return (
  <div className="request-card" key={order.id}>

    <div className="request-user">
      <div className="avatar purple-light">
        {order.customerName?.charAt(0)}
      </div>

      <div>
        <h3>{order.customerName}</h3>
        <p>{order.serviceTitle}</p>
      </div>
    </div>

    <div className="request-buttons">
      <button
        className="accept-btn"
        onClick={() => handleAccept(order.id, order.serviceId)}
      >
        Accept
      </button>

      <button
        className="decline-btn"
        onClick={() => handleReject(order.id, order.serviceId)}
      >
        Decline
      </button>
    </div>

  </div>
);
    })}
  </div>
  </>
  );
};