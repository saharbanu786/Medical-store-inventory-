import React, { useState } from "react";
import axios from "axios";
import "../styles/addMedicineModal.css";

const AddMedicineModal = ({ isOpen, onClose, onMedicineAdded }) => {
  const [formData, setFormData] = useState({
    itemName: "",
    formula: "",
    batchNo: "",
    rackNo: "",
    expiryDate: "",
    quantity: "",
    costPrice: "",
    sellPrice: "",
    manufacturer: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validate required fields
    if (
      !formData.itemName ||
      !formData.formula ||
      !formData.batchNo ||
      !formData.rackNo ||
      !formData.expiryDate ||
      !formData.quantity ||
      !formData.costPrice ||
      !formData.sellPrice
    ) {
      setError("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");

      const response = await axios.post(
        "http://localhost:5000/api/products",
        {
          ...formData,
          quantity: parseInt(formData.quantity),
          costPrice: parseFloat(formData.costPrice),
          sellPrice: parseFloat(formData.sellPrice),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess("Medicine added successfully!");
      setFormData({
        itemName: "",
        formula: "",
        batchNo: "",
        rackNo: "",
        expiryDate: "",
        quantity: "",
        costPrice: "",
        sellPrice: "",
        manufacturer: "",
        category: "",
      });

      // Notify parent component
      if (onMedicineAdded) {
        onMedicineAdded(response.data);
      }

      // Close modal after 1.5 seconds
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add medicine. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Medicine</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {error && <div className="alert error-alert">{error}</div>}
        {success && <div className="alert success-alert">{success}</div>}

        <form onSubmit={handleSubmit} className="medicine-form">
          <div className="form-grid">
            {/* Row 1 */}
            <div className="form-group">
              <label htmlFor="itemName">
                Medicine Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="itemName"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                placeholder="Enter medicine name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="formula">
                Formula <span className="required">*</span>
              </label>
              <input
                type="text"
                id="formula"
                name="formula"
                value={formData.formula}
                onChange={handleChange}
                placeholder="Enter formula"
                required
              />
            </div>

            {/* Row 2 */}
            <div className="form-group">
              <label htmlFor="batchNo">
                Batch No <span className="required">*</span>
              </label>
              <input
                type="text"
                id="batchNo"
                name="batchNo"
                value={formData.batchNo}
                onChange={handleChange}
                placeholder="Enter batch number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="rackNo">
                Rack No <span className="required">*</span>
              </label>
              <input
                type="text"
                id="rackNo"
                name="rackNo"
                value={formData.rackNo}
                onChange={handleChange}
                placeholder="Enter rack number"
                required
              />
            </div>

            {/* Row 3 */}
            <div className="form-group">
              <label htmlFor="expiryDate">
                Expiry Date <span className="required">*</span>
              </label>
              <input
                type="date"
                id="expiryDate"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="manufacturer">Manufacturer</label>
              <input
                type="text"
                id="manufacturer"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
                placeholder="Enter manufacturer name"
              />
            </div>

            {/* Row 4 */}
            <div className="form-group">
              <label htmlFor="quantity">
                Quantity <span className="required">*</span>
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Enter category"
              />
            </div>

            {/* Row 5 */}
            <div className="form-group">
              <label htmlFor="costPrice">
                Cost Price (₹) <span className="required">*</span>
              </label>
              <input
                type="number"
                id="costPrice"
                name="costPrice"
                value={formData.costPrice}
                onChange={handleChange}
                placeholder="Enter cost price"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sellPrice">
                Sell Price (₹) <span className="required">*</span>
              </label>
              <input
                type="number"
                id="sellPrice"
                name="sellPrice"
                value={formData.sellPrice}
                onChange={handleChange}
                placeholder="Enter selling price"
                step="0.01"
                min="0"
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Adding..." : "Add Medicine"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMedicineModal;
