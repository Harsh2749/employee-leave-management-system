// src/App.js
// Main component to define routes and page navigation

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import LeaveApproval from "./pages/LeaveApproval";
import './styles/basic.css';

function App() {
  // Check if user is logged in by checking token presence
  const token = localStorage.getItem("token");

  // Check role stored in localStorage after login (Admin or Employee)
  const role = localStorage.getItem("role");

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes - only accessible if token exists */}
        {token && role === "ADMIN" && (
          <>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/leaves" element={<LeaveApproval />} />
          </>
        )}

        {token && role === "EMPLOYEE" && (
          <>
            <Route path="/employee" element={<EmployeeDashboard />} />
          </>
        )}

        {/* Redirect root path */}
        <Route
          path="/"
          element={token ? (
            role === "ADMIN" ? <Navigate to="/admin" /> : <Navigate to="/employee" />
          ) : (
            <Navigate to="/login" />
          )}
        />

        {/* Fallback for unmatched routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
