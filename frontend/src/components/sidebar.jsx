import React from "react";
import { Link } from "react-router-dom";
import "../styles/dashboard.css";

const Sidebar = ({ role }) => {
  return (
    <div className="sidebar">
      <h2 className="logo">MedInventory</h2>

      <ul>
        <li><Link to={role === "admin" ? "/admin" : "/pharmacist"}>Dashboard</Link></li>

        {role === "admin" && (
          <>
            <li><Link to="/admin/products">Manage Products</Link></li>
            <li><Link to="/admin/stock">Stock Overview</Link></li>
            <li><Link to="/admin/users">Manage Pharmacists</Link></li>
            <li><Link to="/admin/reports">View Reports</Link></li>
          </>
        )}

        {role === "pharmacist" && (
          <>
            <li><Link to="/pharmacist/sell">Sell Medicines</Link></li>
            <li><Link to="/pharmacist/available-stock">Available Stock</Link></li>
            <li><Link to="/pharmacist/low-stock">Low Stock Alerts</Link></li>
            <li><Link to="/pharmacist/expiry">Expiring Soon</Link></li>
            <li><Link to="/pharmacist/sales">Daily Sales</Link></li>
          </>
        )}

        <li>
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;