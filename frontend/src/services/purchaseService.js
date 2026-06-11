import axios from "axios";

const API = "http://localhost:5000/api/purchases";

export const sellMedicine = async (data) => {
  const token = localStorage.getItem("authToken");

  const res = await axios.post(`${API}/sell`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};