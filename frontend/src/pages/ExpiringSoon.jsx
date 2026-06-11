import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "../styles/expiringSoon.css";

const ExpiringSoon = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExpiringProducts();
  }, []);

  const fetchExpiringProducts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        "http://localhost:5000/api/stock/expiring-soon",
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
        err.response?.data?.message || "Failed to fetch expiring products"
      );
    } finally {
      setLoading(false);
    }
  };

  const getDaysRemaining = (expiryDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyClass = (days) => {
    if (days <= 7) return "critical";
    if (days <= 15) return "warning";
    return "caution";
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="pharmacist" />

      <div className="dashboard-content">
        <div className="expiry-header">
          <h1>⏰ Expiring Soon</h1>
          <p className="expiry-description">
            Medicines expiring within 30 days
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading expiring products...</div>
        ) : products.length === 0 ? (
          <div className="no-data success-message">
            ✓ No products expiring soon!
          </div>
        ) : (
          <div className="expiry-container">
            <div className="expiry-stats">
              <div className="stat-card urgent">
                <span>Urgent</span>
                <strong>
                  {products.filter((p) => getDaysRemaining(p.expiryDate) <= 7)
                    .length}
                </strong>
              </div>
              <div className="stat-card soon">
                <span>Soon</span>
                <strong>
                  {
                    products.filter(
                      (p) =>
                        getDaysRemaining(p.expiryDate) > 7 &&
                        getDaysRemaining(p.expiryDate) <= 15
                    ).length
                  }
                </strong>
              </div>
              <div className="stat-card monitor">
                <span>Monitor</span>
                <strong>
                  {products.filter((p) => getDaysRemaining(p.expiryDate) > 15)
                    .length}
                </strong>
              </div>
            </div>

            <div className="expiry-grid">
              {products.map((product) => {
                const daysRemaining = getDaysRemaining(product.expiryDate);
                const urgency = getUrgencyClass(daysRemaining);

                return (
                  <div
                    key={product._id}
                    className={`expiry-card ${urgency}`}
                  >
                    <div className="urgency-indicator">
                      {urgency === "critical" && "🔴"}
                      {urgency === "warning" && "🟡"}
                      {urgency === "caution" && "🟢"}
                    </div>

                    <div className="card-header">
                      <h3>{product.itemName}</h3>
                      <span className="days-badge">{daysRemaining} days</span>
                    </div>

                    <div className="card-details">
                      <p>
                        <strong>Formula:</strong> {product.formula}
                      </p>
                      <p>
                        <strong>Batch:</strong> {product.batchNo}
                      </p>
                      <p>
                        <strong>Quantity:</strong> {product.quantity} units
                      </p>
                      <p>
                        <strong>Expiry:</strong>{" "}
                        {new Date(product.expiryDate).toLocaleDateString(
                          "en-IN"
                        )}
                      </p>
                      <p>
                        <strong>Manufacturer:</strong> {product.manufacturer || "-"}
                      </p>
                    </div>

                    <div className="card-actions">
                      <button className="sell-btn">Sell Now</button>
                      <button className="discard-btn">Mark as Discarded</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpiringSoon;
