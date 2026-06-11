import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import { getAllStock } from "../services/stockService";
import "../styles/dashboard.css";

const StockOverview = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStock();
  }, []);

  const fetchStock = async () => {
    try {
      setLoading(true);
      const data = await getAllStock();
      setProducts(data);
    } catch (err) {
      setError(err.message || "Unable to load stock overview");
    } finally {
      setLoading(false);
    }
  };

  const totalQuantity = products.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockCount = products.filter((item) => item.quantity < 10).length;
  const expiredCount = products.filter((item) => new Date(item.expiryDate) <= new Date()).length;

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Stock Overview</h1>
        </div>

        <div className="card-container" style={{ marginBottom: "24px" }}>
          <div className="card blue">
            <h3>Total Products</h3>
            <p>{products.length}</p>
          </div>
          <div className="card green">
            <h3>Total Quantity</h3>
            <p>{totalQuantity}</p>
          </div>
          <div className="card orange">
            <h3>Low Stock</h3>
            <p>{lowStockCount}</p>
          </div>
          <div className="card purple">
            <h3>Expired Items</h3>
            <p>{expiredCount}</p>
          </div>
        </div>

        {error && <p className="message error">{error}</p>}

        {loading ? (
          <p>Loading stock details...</p>
        ) : (
          <div className="table-container admin-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Formula</th>
                  <th>Batch No</th>
                  <th>Qty</th>
                  <th>Rack</th>
                  <th>Expiry</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>{product.itemName}</td>
                    <td>{product.formula}</td>
                    <td>{product.batchNo}</td>
                    <td>{product.quantity}</td>
                    <td>{product.rackNo}</td>
                    <td>{new Date(product.expiryDate).toLocaleDateString()}</td>
                    <td>₹{product.sellPrice}</td>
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

export default StockOverview;
