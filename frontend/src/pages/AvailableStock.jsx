import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/sidebar";
import "../styles/availableStock.css";

const AvailableStock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchAllStock();
  }, []);

  const fetchAllStock = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("authToken");
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch stock");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.formula.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div className="dashboard-container">
      <Sidebar role="pharmacist" />

      <div className="dashboard-content">
        <div className="stock-header">
          <h1>Available Stock</h1>
          <div className="stock-summary">
            <div className="summary-item">
              <span>Total Items:</span>
              <strong>{products.length}</strong>
            </div>
            <div className="summary-item">
              <span>Total Quantity:</span>
              <strong>{totalStock}</strong>
            </div>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="search-container">
          <input
            type="text"
            placeholder="Search by medicine name or formula..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {loading ? (
          <div className="loading">Loading stock details...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="no-data">
            No products found. {searchTerm && "Try a different search term."}
          </div>
        ) : (
          <div className="table-container">
            <table className="stock-table">
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Formula</th>
                  <th>Batch No</th>
                  <th>Quantity</th>
                  <th>Rack No</th>
                  <th>Cost Price</th>
                  <th>Sell Price</th>
                  <th>Expiry Date</th>
                  <th>Manufacturer</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product._id}>
                    <td>{product.itemName}</td>
                    <td>{product.formula}</td>
                    <td>{product.batchNo}</td>
                    <td>
                      <span
                        className={`quantity ${
                          product.quantity < 10 ? "low-stock" : ""
                        }`}
                      >
                        {product.quantity}
                      </span>
                    </td>
                    <td>{product.rackNo}</td>
                    <td>₹{product.costPrice}</td>
                    <td>₹{product.sellPrice}</td>
                    <td>{new Date(product.expiryDate).toLocaleDateString()}</td>
                    <td>{product.manufacturer || "-"}</td>
                    <td>{product.category || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailableStock;
