import "./service-approvals.css";
import { FaCheckCircle, FaTimesCircle, FaInfoCircle } from "react-icons/fa";
import { adminService } from "../../../../services/admin-service.jsx";
import { useState, useEffect } from "react";

export const ServiceApprovals = ({ onCountChange }) => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const data = await adminService.getPendingServices();
      console.log("pending services =>", data);
      setServices(data || []);
      onCountChange?.(data.length || 0);
      //update queue number in parent
      onCountChange?.(data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const approve = async (id) => {
    try{
    await adminService.approveService(id);
    const updated = services.filter((s) => s.id !== id);
    setServices(updated);
    onCountChange?.(updated.length);
    } catch(error){
      console.log(error.response?.data || error.message);
    }
  };

  const reject = async (id) => {
    try{
    await adminService.rejectService(id);
    const updated = services.filter((s) => s.id !== id);
    setServices(updated);
    onCountChange?.(updated.length);
    } catch(error){
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="queue-container">
      {/* HEADER */}
      <div className="queue-header">
        <h2>Queue ({services.length})</h2>
      </div>

      {services.map((s) => (
         console.log("service item =>", s),
        <div className="service-card" key={s.id}>
          <div className="images">
            {s.imageBytes ?(
              <img src={`data:image/jpeg;base64,${s.imageBytes}`} alt="" />
            ) : (
              <div className="no-image">No Image</div>
            )}
          </div>
          <div className="service-main">
            <p className="category">{s.category}</p>
            <h3>{s.title}</h3>
            <p className="desc">{s.description}</p>
            <div className="meta">
              <span>
                <b>Provider:</b> {s.providerName}
              </span>
              <span>
                <b>Price:</b>
                {s.price}{" "}
              </span>
              <span>
                <b>Delivery:</b>
                {s.durationInDays} days
              </span>
            </div>
          </div>
          <div className="actions">
            <button className="approve" onClick={() => approve(s.id)}>
              <FaCheckCircle /> Approve
            </button>

            <button className="reject" onClick={() => reject(s.id)}>
              <FaTimesCircle /> Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
