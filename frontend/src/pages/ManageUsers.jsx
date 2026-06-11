import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import { getPharmacists, addPharmacist, deletePharmacist } from "../services/userService";
import "../styles/dashboard.css";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getPharmacists();
      setUsers(data);
    } catch (error) {
      setMessage(error.message || "Unable to load pharmacists");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await addPharmacist(formData);
      setMessage("Pharmacist added successfully.");
      setFormData({ name: "", email: "", password: "" });
      loadUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || "Unable to add pharmacist");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this pharmacist?")) return;
    try {
      await deletePharmacist(id);
      setMessage("Pharmacist removed successfully.");
      loadUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to remove pharmacist");
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Manage Pharmacists</h1>
        </div>

        <div className="admin-grid two-column">
          <section className="panel-card">
            <h2>Add Pharmacist</h2>
            <form className="admin-form" onSubmit={handleCreate}>
              <div className="form-row">
                <input name="name" required placeholder="Full Name" value={formData.name} onChange={handleChange} />
                <input name="email" type="email" required placeholder="Email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="form-row">
                <input name="password" type="password" required placeholder="Password" value={formData.password} onChange={handleChange} />
              </div>
              <button className="primary-btn" type="submit">Create Pharmacist</button>
            </form>
            {message && <p className="message success">{message}</p>}
          </section>

          <section className="panel-card">
            <h2>Pharmacist List</h2>
            {loading ? (
              <p>Loading pharmacists...</p>
            ) : (
              <div className="table-container admin-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <button className="danger-btn" onClick={() => handleDelete(user._id)}>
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

export default ManageUsers;
