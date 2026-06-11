import axios from "axios";

const API = "http://localhost:5000/api/users";

const getAuthHeaders = () => {
  const token = localStorage.getItem("authToken");
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const getPharmacists = async () => {
  const res = await axios.get(API, getAuthHeaders());
  return res.data;
};

export const addPharmacist = async (payload) => {
  const res = await axios.post(API, payload, getAuthHeaders());
  return res.data;
};

export const deletePharmacist = async (id) => {
  const res = await axios.delete(`${API}/${id}`, getAuthHeaders());
  return res.data;
};
