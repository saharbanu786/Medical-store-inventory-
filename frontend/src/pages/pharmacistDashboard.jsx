import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/sidebar";
import "../styles/dashboard.css";

const PharmacistDashboard = () => {

  return (
    <div className="dashboard-container">
      <Sidebar role="pharmacist" />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Pharmacist Dashboard</h1>
        </div>

        <div className="card-container">
          <div className="card blue">
            <h3>Total Medicines</h3>
            <p>13</p>
          </div>

          <Link to="/pharmacist/available-stock" className="card card-link green">
            <h3>Available Stock</h3>
            <p>1442</p>
          </Link>

          <Link to="/pharmacist/sales" className="card card-link orange">
            <h3>Sales Today</h3>
            <p>15</p>
          </Link>

          <Link to="/pharmacist/expiry" className="card card-link purple">
            <h3>Expiring Soon</h3>
            <p>Vitamin D - 15 days left</p>
          </Link>
        </div>

        <div className="info-container">
          <Link to="/pharmacist/low-stock" className="info-card info-clickable">
            <h3>Low Stock Medicines</h3>
            <p>Insulin - 2 left</p>
          </Link>

          <Link to="/pharmacist/available-stock" className="info-card info-clickable">
            <h3>View Full Stock</h3>
            <p>Open the Available Stock page</p>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default PharmacistDashboard;