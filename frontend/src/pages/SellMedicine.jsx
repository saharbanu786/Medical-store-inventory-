import { useEffect, useState } from "react";
import axios from "axios";
import { sellMedicine } from "../services/purchaseService";
import "../styles/SellMedicine.css";

const SellMedicine = () => {
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setProducts(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to fetch products");
    }
  };

  const handleSell = async () => {
    try {
      const res = await sellMedicine({
        productId,
        quantity,
      });

      setMessage(res.message);
      fetchProducts(); // refresh stock
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="sell-container">
      <h2>Sell Medicines</h2>

      <select onChange={(e) => setProductId(e.target.value)}>
        <option value="">Select Product</option>
        {products.map((p) => (
          <option key={p._id} value={p._id}>
            {p.itemName} (Stock: {p.quantity})
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button onClick={handleSell}>Sell</button>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default SellMedicine;