import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import Layout from "./components/Layout";
import Allowance from "./components/Allowance";
import Deduction from "./components/Deduction";
import Department from "./components/Department";
import Employee from "./components/Employee";
import Login from "./components/Login";
import Register from "./components/Register";
import Payment from "./components/Payment";
import Report from "./components/Report";
import ForgotPassword from "./components/ForgotPassword";
import NotFound from "./components/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./components/Dashboard";

const App = () => (
  <Router>
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>}
          />
          <Route
            path="/department"
            element={<ProtectedRoute><Layout><Department /></Layout></ProtectedRoute>}
          />
          <Route
            path="/employee"
            element={<ProtectedRoute><Layout><Employee /></Layout></ProtectedRoute>}
          />
          <Route
            path="/allowance"
            element={<ProtectedRoute><Layout><Allowance /></Layout></ProtectedRoute>}
          />
          <Route
            path="/deduction"
            element={<ProtectedRoute><Layout><Deduction /></Layout></ProtectedRoute>}
          />
          <Route
            path="/payment"
            element={<ProtectedRoute><Layout><Payment /></Layout></ProtectedRoute>}
          />
          <Route
            path="/reports"
            element={<ProtectedRoute><Layout><Report /></Layout></ProtectedRoute>}
          />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  </Router>
);

export default App;
