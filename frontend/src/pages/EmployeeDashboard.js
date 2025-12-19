// src/pages/EmployeeDashboard.js
// Employee dashboard: apply for leave and view leave requests

import React, { useState, useEffect } from "react";
import api from "../api/axios";
import ApplyLeaveForm from "../components/ApplyLeaveForm";
import LeaveList from "../components/LeaveList";

function EmployeeDashboard() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch leaves of logged-in employee
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const response = await api.get("/leaves/my"); // backend endpoint to get leaves for logged in employee
      setLeaves(response.data);
    } catch (err) {
      setError("Failed to load leaves.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Callback when a new leave is applied
  const handleAddLeave = (newLeave) => {
    setLeaves((prev) => [...prev, newLeave]);
  };

  return (
    <div className="container mt-4">
      <h2>Employee Dashboard</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <ApplyLeaveForm onAdd={handleAddLeave} />

      <hr />

      {loading ? (
        <p>Loading leave requests...</p>
      ) : (
        <LeaveList leaves={leaves} />
      )}
    </div>
  );
}

export default EmployeeDashboard;
