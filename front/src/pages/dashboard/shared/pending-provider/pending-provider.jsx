import "./pending-provider.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { adminService } from "../../../../services/admin-service";
import { FaCheckCircle, FaTimesCircle, FaInfoCircle } from "react-icons/fa";
export const PendingProvider = () => {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    loadProviders();
  }, []);

  const loadProviders = async () => {
    try {
      const data = await adminService.getPendingProviders();
      console.log(data);
      setProviders(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const approve = async (id) => {
    try {
      await adminService.approveProvider(id);
      setProviders((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const reject = async (id) => {
    try {
      await adminService.rejectProvider(id);
      setProviders((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <>
      <div className="section-title">
        <h2>Verification Requests</h2>
        <div className="sub">
          <span>
            Showing 1-{providers.length} of {providers.length}
          </span>
        </div>
      </div>
      <div className="table">
        {/* HEADER */}
        <div className="row head">
          <div className="prov">Provider</div>
          <div>Reg. Date</div>
          <div className="act">Actions</div>
        </div>
        {providers.map((p, index) => (
          <div className="row" key={p.id || index}>
            <div className="provider">
              <div className="avatar">
                {p.name
                  ?.split(" ")
                  .map((n) => n[0])
                  ?.join("") || "PP"}
              </div>
              <div>
                <p className="name">{p.name}</p>
                <p className="email">{p.email}</p>
              </div>
            </div>
            <div>{new Date(p.createdAt).toLocaleDateString()}</div>
            <div className="actions">
              <FaCheckCircle
                className="approve"
                onClick={() => approve(p.id)}
              />
              <FaTimesCircle
                className="reject"
                onClick={() => reject(p.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
