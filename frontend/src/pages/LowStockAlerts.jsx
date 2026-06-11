import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "../styles/lowStockAlerts.css";

const LowStockAlerts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLowStock();
  }, []);

  const fetchLowStock = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        "http://localhost:5000/api/stock/low-stock",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setProducts(res.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch low stock alerts"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="pharmacist" />

      <div className="dashboard-content">
        <div className="alert-header">
          <h1>⚠️ Low Stock Alerts</h1>
          <p className="alert-description">
            Medicines with quantity less than 10 units
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading low stock items...</div>
        ) : products.length === 0 ? (
          <div className="no-data success-message">
            ✓ All medicines have sufficient stock!
          </div>
        ) : (
          <div className="alerts-container">
            <div className="alert-stats">
              <div className="stat-box critical">
                <span>Critical</span>
                <strong>
                  {products.filter((p) => p.quantity <= 2).length}
                </strong>
              </div>
              <div className="stat-box warning">
                <span>Warning</span>
                <strong>
                  {products.filter((p) => p.quantity > 2 && p.quantity < 10)
                    .length}
                </strong>
              </div>
              <div className="stat-box total">
                <span>Total Items</span>
                <strong>{products.length}</strong>
              </div>
            </div>

            <div className="alerts-list">
              {products.map((product) => (
                <div
                  key={product._id}
                  className={`alert-card ${
                    product.quantity <= 2 ? "critical" : "warning"
                  }`}
                >
                  <div className="alert-left">
                    <div className="severity-badge">
                      {product.quantity <= 2 ? "🔴 CRITICAL" : "🟡 WARNING"}
                    </div>
                    <h3>{product.itemName}</h3>
                    <p className="formula">Formula: {product.formula}</p>
                  </div>

                  <div className="alert-center">
                    <div className="quantity-info">
                      <span>Current Stock:</span>
                      <p className="quantity-value">{product.quantity}</p>
                    </div>
                    <div className="details">
                      <p>
                        <strong>Batch:</strong> {product.batchNo}
                      </p>
                      <p>
                        <strong>Rack:</strong> {product.rackNo}
                      </p>
                    </div>
                  </div>

                  <div className="alert-right">
                    <div className="price-info">
                      <p>
                        <strong>Sell Price:</strong> ₹{product.sellPrice}
                      </p>
                      <p>
                        <strong>Cost Price:</strong> ₹{product.costPrice}
                      </p>
                    </div>
                    <button
                      className="order-btn"
                      onClick={() =>
                        alert(`Create order for ${product.itemName}`)
                      }
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LowStockAlerts;
