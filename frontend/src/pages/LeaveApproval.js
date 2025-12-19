// src/pages/LeaveApproval.js
// Admin page to view and approve/reject leave requests

import React, { useState, useEffect } from "react";
import api from "../api/axios";

function LeaveApproval() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all leave requests (Admin)
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const response = await api.get("/leaves");
      setLeaves(response.data);
    } catch (err) {
      setError("Failed to load leave requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Handle approve or reject leave
  const handleUpdateStatus = async (leaveId, status) => {
    try {
      await api.put(`/leaves/${leaveId}`, { status });
      // Update local state for immediate UI update
      setLeaves((prevLeaves) =>
        prevLeaves.map((leave) =>
          leave.id === leaveId ? { ...leave, status } : leave
        )
      );
    } catch (err) {
      alert("Failed to update leave status.");
    }
  };

  if (loading) return <p>Loading leave requests...</p>;

  if (error) return <div className="alert alert-danger">{error}</div>;

  if (leaves.length === 0) return <p>No leave requests found.</p>;

  return (
    <div className="container mt-4">
      <h2>Leave Approval</h2>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Employee Email</th>
            <th>Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(({ id, employeeEmail, type, startDate, endDate, status }) => (
            <tr key={id}>
              <td>{employeeEmail}</td>
              <td>{type}</td>
              <td>{new Date(startDate).toLocaleDateString()}</td>
              <td>{new Date(endDate).toLocaleDateString()}</td>
              <td>
                {status === "PENDING" && (
                  <span className="badge bg-warning text-dark">Pending</span>
                )}
                {status === "APPROVED" && (
                  <span className="badge bg-success">Approved</span>
                )}
                {status === "REJECTED" && (
                  <span className="badge bg-danger">Rejected</span>
                )}
              </td>
              <td>
                {status === "PENDING" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleUpdateStatus(id, "APPROVED")}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleUpdateStatus(id, "REJECTED")}
                    >
                      Reject
                    </button>
                  </>
                )}
                {(status === "APPROVED" || status === "REJECTED") && (
                  <em>No actions available</em>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveApproval;
