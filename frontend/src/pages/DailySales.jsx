import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "../styles/dailySales.css";

const DailySales = () => {
  const [salesData, setSalesData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDailySales();
  }, []);

  const fetchDailySales = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        "http://localhost:5000/api/stock/daily-sales",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSalesData(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch daily sales");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("en-IN");
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="pharmacist" />

      <div className="dashboard-content">
        <div className="sales-header">
          <h1>📊 Daily Sales</h1>
          <p className="sales-description">Today's sales transactions</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading daily sales...</div>
        ) : !salesData || salesData.transactionCount === 0 ? (
          <div className="no-data">
            <p>No sales recorded today.</p>
          </div>
        ) : (
          <div className="sales-container">
            <div className="sales-summary">
              <div className="summary-card revenue">
                <div className="card-icon">💰</div>
                <div className="card-content">
                  <span>Total Revenue</span>
                  <p className="amount">
                    {formatCurrency(salesData.totalAmount)}
                  </p>
                </div>
              </div>

              <div className="summary-card transactions">
                <div className="card-icon">🧾</div>
                <div className="card-content">
                  <span>Transactions</span>
                  <p className="amount">{salesData.transactionCount}</p>
                </div>
              </div>

              <div className="summary-card items">
                <div className="card-icon">📦</div>
                <div className="card-content">
                  <span>Items Sold</span>
                  <p className="amount">{salesData.totalItems}</p>
                </div>
              </div>

              <div className="summary-card average">
                <div className="card-icon">📈</div>
                <div className="card-content">
                  <span>Avg Transaction</span>
                  <p className="amount">
                    {formatCurrency(
                      salesData.totalAmount / salesData.transactionCount
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="sales-list">
              <h2>Transaction Details</h2>
              <div className="transactions-table">
                <table>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Item Name</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Total Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesData.sales.map((sale, idx) => (
                      <React.Fragment key={sale._id}>
                        {sale.items.map((item, itemIdx) => (
                          <tr key={`${sale._id}-${itemIdx}`}>
                            <td>
                              {itemIdx === 0 ? formatTime(sale.createdAt) : "-"}
                            </td>
                            <td>{item.itemName}</td>
                            <td className="quantity">{item.quantity}</td>
                            <td>{formatCurrency(item.price)}</td>
                            <td className="amount">
                              {formatCurrency(item.price * item.quantity)}
                            </td>
                          </tr>
                        ))}
                        <tr className="transaction-separator">
                          <td colSpan="4" style={{ textAlign: "right" }}>
                            <strong>Transaction Total:</strong>
                          </td>
                          <td className="transaction-total">
                            <strong>
                              {formatCurrency(sale.totalAmount)}
                            </strong>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="daily-summary-footer">
                <h3>Daily Summary</h3>
                <div className="summary-details">
                  <p>
                    <strong>Total Transactions:</strong>{" "}
                    {salesData.transactionCount}
                  </p>
                  <p>
                    <strong>Items Sold:</strong> {salesData.totalItems}
                  </p>
                  <p>
                    <strong>Daily Revenue:</strong>{" "}
                    <span className="total-revenue">
                      {formatCurrency(salesData.totalAmount)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailySales;
