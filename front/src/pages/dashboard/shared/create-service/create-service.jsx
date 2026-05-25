import { useState, useEffect } from "react";
import { servicesService } from "../../../../services/services-service.jsx";
import { getAuthToken } from "../../../../helpers/auth.jsx";
import { jwtDecode } from "jwt-decode";

/** Get the logged-in provider's name from the JWT token */
const getProviderNameFromToken = () => {
  const token = getAuthToken();
  if (!token) return "";
  try {
    const decoded = jwtDecode(token);
    return (
      decoded.unique_name ||
      decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] ||
      ""
    );
  } catch {
    return "";
  }
};

export const CreateService = ({ onSubmit, initialData }) => {
  const [categories, setCategories] = useState([]);
  const providerName = getProviderNameFromToken();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    categoryId: "",
    price: "",
    duration: "",
    image: null,
  });

  // Load categories for the dropdown
  useEffect(() => {
    servicesService.getCategories().then((data) => {
      setCategories(Array.isArray(data) ? data : []);
    }).catch(() => setCategories([]));
  }, []);

  // Pre-fill form when editing an existing service
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        categoryId: initialData.categoryId || "",
        price: initialData.price || "",
        duration: initialData.durationInDays || "",
        image: null,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    setFormData({ ...formData, image: e.target.files[0] || null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (initialData) {
      onSubmit(formData, initialData.id);
    } else {
      onSubmit(formData);
    }
  };

  const isEditing = !!initialData;

  return (
    <>
      <div className="create-service-container">
        <div className="section-header">
          <h2>{isEditing ? "Edit Service" : "Create New Service"}</h2>
        </div>

        {/* Read-only provider name — auto-filled from JWT */}
        <div className="form-group">
          <label>Provider Name</label>
          <input
            type="text"
            value={providerName}
            readOnly
            className="input-readonly"
            placeholder="Auto-filled from your account"
          />
        </div>

        <form className="create-service-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Service Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter service title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe your service"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category dropdown — loads from /api/Category */}
          <div className="form-group">
            <label>Category</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select a category --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Price ($)</label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Delivery Time (days)</label>
            <input
              type="number"
              name="duration"
              placeholder="Enter duration in days"
              value={formData.duration}
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          {/* Image upload — only for creating new services */}
          {!isEditing && (
            <div className="form-group">
              <label>Service Image</label>
              <input type="file" accept="image/*" onChange={handleImage} />
            </div>
          )}

          <button type="submit" className="create-btn">
            {isEditing ? "Save Changes" : "Create Service →"}
          </button>
        </form>
      </div>
    </>
  );
};