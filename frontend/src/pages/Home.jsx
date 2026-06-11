import React, { useEffect } from "react";
import "../styles/home.css";
import { Link, useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/about") {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    } else if (location.pathname === "/contact") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <h1>
          Medical Store <br /> Inventory System
        </h1>

        <p>
          Achieve real-time stock accuracy, automate reorders,
          track batches and barcodes, and manage medical inventory
          across outlets with a fast, mobile-first solution.
        </p>

        <Link to="/register" className="hero-btn">
          Try it for free
        </Link>
      </section>

      {/* Cards Section */}
      <section className="cards-section">

        <div className="card">
          <h3>Stock Summary</h3>
          <p><strong>70</strong> Products</p>
          <p><strong>15</strong> Low Stock Items</p>
          <p><strong>1200</strong> Total Quantity</p>
        </div>

        <div className="card">
          <h3>Current Stock</h3>
          <ul>
            <li>Paracetamol - 120 strips</li>
            <li>Insulin - 40 units</li>
            <li>Syringes - 300 pcs</li>
            <li>Glucose - 25 bottles</li>
          </ul>
        </div>

      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About MedInventory</h2>
        <p>
          MedInventory helps healthcare providers maintain accurate stock levels,
          reduce waste, and improve patient care. Our system tracks medicines,
          automates alerts for low stock, and ensures seamless management across
          all outlets.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>Email: support@medinventory.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: 123 Medical Street, Health City, India</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 MedInventory. All rights reserved.</p>
      </footer>
      
    </div>
  );
};

export default Home;