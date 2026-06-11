import React, { useState } from "react";
import { registerUser } from "../services/AuthService";
import "../styles/auth.css";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false); 
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.role) {
      setIsError(true);
      setMessage("Please select a role ❗");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const data = await registerUser(formData);

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("role", data.role);

      setIsError(false);
      setMessage("Registration Successful ");

      setTimeout(() => {
        if (data.role === "admin") navigate("/admin");
        else if (data.role === "pharmacist") navigate("/pharmacist");
      }, 1000);

    } catch (error) {
      setIsError(true);
      setMessage(error.message || "Registration Failed ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Medical Inventory Register</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleChange}
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select Role</option>
            <option value="admin">Admin</option>
            <option value="pharmacist">Pharmacist</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {message && (
          <p className={`message ${isError ? "error" : "success"}`}>
            {message}
          </p>
        )}

        <p className="switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;