import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import { getAllStock } from "../services/stockService";
import { addMedicine, deleteMedicine } from "../services/medicineService";
import "../styles/dashboard.css";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    itemName: "",
    formula: "",
    batchNo: "",
    expiryDate: "",
    rackNo: "",
    quantity: "",
    costPrice: "",
    sellPrice: "",
    manufacturer: "",
    category: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllStock();
      setProducts(data);
    } catch (error) {
      setMessage(error.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      setMessage("Adding product...");
      const productData = {
        ...formData,
        quantity: Number(formData.quantity || 0),
        costPrice: Number(formData.costPrice || 0),
        sellPrice: Number(formData.sellPrice || 0),
      };
      await addMedicine(productData);
      setMessage("Product added successfully.");
      setFormData({
        itemName: "",
        formula: "",
        batchNo: "",
        expiryDate: "",
        rackNo: "",
        quantity: "",
        costPrice: "",
        sellPrice: "",
        manufacturer: "",
        category: "",
      });
      loadProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || "Failed to add product.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this product permanently?")) return;
    try {
      await deleteMedicine(id);
      setMessage("Product removed successfully.");
      loadProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to remove product.");
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Manage Products</h1>
        </div>

        <div className="admin-grid two-column">
          <section className="panel-card">
            <h2>Add New Medicine</h2>
            <form className="admin-form" onSubmit={handleAddProduct}>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="itemName">Medicine Name</label>
                  <input id="itemName" name="itemName" value={formData.itemName} onChange={handleInput} placeholder="e.g. Vitamin C" required />
                </div>
                <div className="input-group">
                  <label htmlFor="formula">Formula</label>
                  <input id="formula" name="formula" value={formData.formula} onChange={handleInput} placeholder="e.g. 500mg" required />
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="batchNo">Batch Number</label>
                  <input id="batchNo" name="batchNo" value={formData.batchNo} onChange={handleInput} placeholder="e.g. CVD-2233" required />
                </div>
                <div className="input-group">
                  <label htmlFor="expiryDate">Expiry Date</label>
                  <input id="expiryDate" name="expiryDate" type="date" value={formData.expiryDate} onChange={handleInput} required />
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="rackNo">Rack Number</label>
                  <input id="rackNo" name="rackNo" value={formData.rackNo} onChange={handleInput} placeholder="e.g. A3" required />
                </div>
                <div className="input-group">
                  <label htmlFor="quantity">Quantity</label>
                  <input id="quantity" name="quantity" type="number" min="0" value={formData.quantity} onChange={handleInput} placeholder="e.g. 50" required />
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="costPrice">Cost Price</label>
                  <input id="costPrice" name="costPrice" type="number" min="0" value={formData.costPrice} onChange={handleInput} placeholder="e.g. 45" required />
                </div>
                <div className="input-group">
                  <label htmlFor="sellPrice">Sell Price</label>
                  <input id="sellPrice" name="sellPrice" type="number" min="0" value={formData.sellPrice} onChange={handleInput} placeholder="e.g. 58" required />
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="manufacturer">Manufacturer</label>
                  <input id="manufacturer" name="manufacturer" value={formData.manufacturer} onChange={handleInput} placeholder="e.g. Cipla" />
                </div>
                <div className="input-group">
                  <label htmlFor="category">Category</label>
                  <input id="category" name="category" value={formData.category} onChange={handleInput} placeholder="e.g. Analgesic" />
                </div>
              </div>
              <button className="primary-btn" type="submit">Save Medicine</button>
            </form>
          </section>

          <section className="panel-card">
            <h2>Product List</h2>
            {message && <p className="message success">{message}</p>}
            {loading ? (
              <p>Loading products...</p>
            ) : (
              <div className="table-container admin-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Formula</th>
                      <th>Qty</th>
                      <th>Batch</th>
                      <th>Rack</th>
                      <th>Price</th>
                      <th>Expiry</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id}>
                        <td>{product.itemName}</td>
                        <td>{product.formula}</td>
                        <td>{product.quantity}</td>
                        <td>{product.batchNo}</td>
                        <td>{product.rackNo || "-"}</td>
                        <td>₹{product.sellPrice}</td>
                        <td>{new Date(product.expiryDate).toLocaleDateString()}</td>
                        <td>
                          <button className="danger-btn" onClick={() => handleDelete(product._id)}>
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default ManageProducts;
