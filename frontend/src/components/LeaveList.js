// src/components/LeaveList.js
// Displays list of leave requests with status

import React from "react";

function LeaveList({ leaves }) {
  if (leaves.length === 0) {
    return <p>No leave requests found.</p>;
  }

  return (
    <div>
      <h4>Your Leave Requests</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(({ id, type, startDate, endDate, status }) => (
            <tr key={id}>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveList;
