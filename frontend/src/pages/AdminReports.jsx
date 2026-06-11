import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "../styles/dashboard.css";

const AdminReports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchReport();
  }, []);

  const chartData = report
    ? [
        { label: "Products", value: report.totalProducts, display: report.totalProducts, color: "#2563eb" },
        { label: "Stock", value: report.totalStock, display: report.totalStock, color: "#16a34a" },
        { label: "Revenue", value: report.revenue, display: `₹${report.revenue}`, color: "#8b5cf6" },
      ]
    : [];

  const maxChartValue = Math.max(...chartData.map((item) => item.value), 1);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");
      const res = await axios.get("http://localhost:5000/api/reports/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReport(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load reports");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Reports</h1>
        </div>

        {error && <p className="message error">{error}</p>}

        {loading ? (
          <p>Loading report summary...</p>
        ) : report ? (
          <>
            <div className="card-container" style={{ marginBottom: "24px" }}>
              <div className="card blue">
                <h3>Total Products</h3>
                <p>{report.totalProducts}</p>
              </div>
              <div className="card green">
                <h3>Total Stock</h3>
                <p>{report.totalStock}</p>
              </div>
              <div className="card purple">
                <h3>Revenue</h3>
                <p>₹{report.revenue}</p>
              </div>
            </div>

            <section className="panel-card report-chart-card">
              <h2>Report Snapshot</h2>
              <div className="bar-chart">
                <div className="bar-chart-axis">
                  {[100, 80, 60, 40, 20, 0].map((value) => (
                    <div key={value} className="axis-row">
                      <span>{value}%</span>
                      <div className="axis-line" />
                    </div>
                  ))}
                </div>
                <div className="bar-chart-columns">
                  {chartData.map((item) => (
                    <div key={item.label} className="bar-column">
                      <div className="bar-column-fill-wrapper">
                        <div
                          className="bar-column-fill"
                          style={{
                            height: `${Math.max(6, Math.round((item.value / maxChartValue) * 100))}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                      <p className="bar-value">{item.display}</p>
                      <p className="bar-label">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="info-container">
              <div className="info-card">
                <h3>Out of Stock</h3>
                <p>{report.outOfStock.length ? report.outOfStock.join(", ") : "None"}</p>
              </div>
              <div className="info-card">
                <h3>Highest Sale</h3>
                <p>{report.highestSale.name}</p>
                <p>{report.highestSale.unitsSold} units sold</p>
              </div>
              <div className="info-card">
                <h3>Low Stock Alerts</h3>
                <ul>
                  {report.lowStock.length > 0 ? (
                    report.lowStock.map((item) => (
                      <li key={item.name}>{item.name} — {item.quantity}</li>
                    ))
                  ) : (
                    <li>All tracked stock is healthy</li>
                  )}
                </ul>
              </div>
            </div>
          </>
        ) : (
          <p>No report data available.</p>
        )}
      </div>
    </div>
  );
};

export default AdminReports;
