// src/pages/AdminDashboard.js
// Admin dashboard: shows employee list and add employee form

import React, { useState, useEffect } from "react";
import api from "../api/axios";
import EmployeeList from "../components/EmployeeList";
import AddEmployeeForm from "../components/AddEmployeeForm";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await api.get("/employees");
      setEmployees(response.data);
    } catch (err) {
      setError("Failed to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Callback when a new employee is added
  const handleAddEmployee = (newEmployee) => {
    setEmployees((prev) => [...prev, newEmployee]);
  };

  // Callback to remove employee after deletion
  const handleDeleteEmployee = (deletedId) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== deletedId));
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <AddEmployeeForm onAdd={handleAddEmployee} />

      <hr />

      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <EmployeeList employees={employees} onDelete={handleDeleteEmployee} />
      )}
    </div>
  );
}

export default AdminDashboard;
