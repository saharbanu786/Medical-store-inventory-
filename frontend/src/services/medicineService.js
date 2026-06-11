import axios from "axios";

const API = "http://localhost:5000/api/products";

export const addMedicine = async (medicineData) => {
  const token = localStorage.getItem("authToken");

  const res = await axios.post(API, medicineData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return res.data;
};

export const updateMedicine = async (id, medicineData) => {
  const token = localStorage.getItem("authToken");

  const res = await axios.put(`${API}/${id}`, medicineData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return res.data;
};

export const deleteMedicine = async (id) => {
  const token = localStorage.getItem("authToken");

  const res = await axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};
