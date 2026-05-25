import React from "react";
import { servicesService } from "../../../../services/services-service.jsx";


export const ShowServices = ({ services = [], onDelete, onEdit }) => {

  return (
    <>
      <div className="active-orders-section">

        <div className="section-header">
          <h2>My Services</h2>
        </div>

        <div className="services-container">

          {services?.map((service) => {
            return (
              <div className="service-card" key={service.id}>
                <img
                  src={
                    service.imageBytes ? `data:image/jpeg;base64,${service.imageBytes}` :
                    "https://via.placeholder.com/400x220"
                  }
                  className="service-image"
                  alt={service.title}
                />

                <div className="service-content">
                  <div className="service-top">

                    <div className="provider-info">
                      <div className="provider-avatar">
                        {service.providerName?.charAt(0)}
                      </div>

                      <div>
                        <h4>{service.providerName}</h4>
                        <span>{service.categoryName}</span>
                      </div>
                    </div>

                    <div className="service-price">
                      ${service.price}
                    </div>

                  </div>

                
                  <h3 className="service-title">
                    {service.title}
                  </h3>

                
                  <p className="service-description">
                    {service.description}
                  </p>

                 
                  <div className="service-details">

                    <div className="detail-box">
                      <span>Category</span>
                      <strong>{service.categoryName}</strong>
                    </div>

                    <div className="detail-box">
                      <span>Delivery</span>
                      <strong>{service.durationInDays} Days</strong>
                    </div>

                  </div>

                 
                  <div className="service-actions">

                    <button className="edit-btn" onClick={() => onEdit(service)}>
                      Edit
                    </button>

                    <button className="delete-btn" onClick={() => onDelete(service.id)}>
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </>
  );
};