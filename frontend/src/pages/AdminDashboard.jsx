import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "../styles/dashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [totals, setTotals] = useState({ totalProducts: "—", totalStock: "—" });

  useEffect(() => {
    const loadTotals = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const res = await axios.get("http://localhost:5000/api/reports/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTotals({
          totalProducts: res.data.totalProducts ?? "—",
          totalStock: res.data.totalStock ?? "—",
        });
      } catch (error) {
        setTotals({ totalProducts: "—", totalStock: "—" });
      }
    };

    loadTotals();
  }, []);

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
        </div>

        <div className="card-container">
          <div
            className="card blue clickable"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/admin/products")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && navigate("/admin/products")}
          >
            <h3>Total Products</h3>
            <p>{totals.totalProducts}</p>
          </div>

          <div
            className="card green clickable"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/admin/stock")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && navigate("/admin/stock")}
          >
            <h3>Total Stock</h3>
            <p>{totals.totalStock}</p>
          </div>

          <div
            className="card orange clickable"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/admin/users")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && navigate("/admin/users")}
          >
            <h3>Manage Pharmacists</h3>
            <p>Invite and remove staff</p>
          </div>

          <div
            className="card purple clickable"
            role="button"
            tabIndex={0}
            onClick={() => navigate("/admin/reports")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && navigate("/admin/reports")}
          >
            <h3>View Reports</h3>
            <p>Sales and inventory metrics</p>
          </div>
        </div>

        <div className="info-container">
          <div className="info-card">
            <h3>Clean Workspace</h3>
            <p>Only admin features are shown here.</p>
          </div>

          <div className="info-card">
            <h3>Stock Control</h3>
            <p>Use stock overview to inspect available items and low inventory.</p>
          </div>

          <div className="info-card">
            <h3>Product Management</h3>
            <p>Add or remove medicines directly from the product panel.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;