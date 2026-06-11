import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import ManageProducts from "./pages/ManageProducts";
import StockOverview from "./pages/StockOverview";
import ManageUsers from "./pages/ManageUsers";
import AdminReports from "./pages/AdminReports";
import PharmacistDashboard from "./pages/pharmacistDashboard";
import SellMedicine from "./pages/SellMedicine";
import AvailableStock from "./pages/AvailableStock";
import LowStockAlerts from "./pages/LowStockAlerts";
import ExpiringSoon from "./pages/ExpiringSoon";
import DailySales from "./pages/DailySales";
import Navbar from "./components/Navbar";

const getUserRole = () => {
  return localStorage.getItem("role"); // "admin" or "pharmacist"
};

function Layout() {
  const location = useLocation();
  const role = getUserRole();

  const hideNavbar =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/pharmacist");

  return (
    <div className="app">
      {!hideNavbar && <Navbar />}

      <div className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Home />} />
          <Route path="/contact" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Route */}
          <Route
            path="/admin"
            element={
              role === "admin" ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/admin/products"
            element={
              role === "admin" ? (
                <ManageProducts />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/admin/stock"
            element={
              role === "admin" ? (
                <StockOverview />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/admin/users"
            element={
              role === "admin" ? (
                <ManageUsers />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/admin/reports"
            element={
              role === "admin" ? (
                <AdminReports />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Pharmacist Dashboard */}
          <Route
            path="/pharmacist"
            element={
              role === "pharmacist" ? (
                <PharmacistDashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ✅ Sell Medicines Page (NEW) */}
          <Route
            path="/pharmacist/sell"
            element={
              role === "pharmacist" ? (
                <SellMedicine />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ✅ Available Stock Page (NEW) */}
          <Route
            path="/pharmacist/available-stock"
            element={
              role === "pharmacist" ? (
                <AvailableStock />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ✅ Low Stock Alerts Page (NEW) */}
          <Route
            path="/pharmacist/low-stock"
            element={
              role === "pharmacist" ? (
                <LowStockAlerts />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ✅ Expiring Soon Page (NEW) */}
          <Route
            path="/pharmacist/expiry"
            element={
              role === "pharmacist" ? (
                <ExpiringSoon />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ✅ Daily Sales Page (NEW) */}
          <Route
            path="/pharmacist/sales"
            element={
              role === "pharmacist" ? (
                <DailySales />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;