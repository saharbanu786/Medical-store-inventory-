import axios from "axios";

const STOCK_API = "http://localhost:5000/api/stock";
const PRODUCTS_API = "http://localhost:5000/api/products";

export const getAllStock = async () => {
  const token = localStorage.getItem("authToken");

  const res = await axios.get(PRODUCTS_API, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const getStockById = async (id) => {
  const token = localStorage.getItem("authToken");

  const res = await axios.get(`${PRODUCTS_API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const getLowStockData = async () => {
  const token = localStorage.getItem("authToken");
  const res = await axios.get(`${STOCK_API}/low-stock`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getExpiringData = async () => {
  const token = localStorage.getItem("authToken");
  const res = await axios.get(`${STOCK_API}/expiring-soon`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getDailySalesData = async () => {
  const token = localStorage.getItem("authToken");
  const res = await axios.get(`${STOCK_API}/daily-sales`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
