// src/components/EmployeeList.js
// Displays list of employees with delete option

import React from "react";
import api from "../api/axios";

function EmployeeList({ employees, onDelete }) {
  // Handle delete button click
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      await api.delete(`/employees/${id}`);
      onDelete(id); // Notify parent to update UI
    } catch (error) {
      alert("Failed to delete employee.");
    }
  };

  if (employees.length === 0) {
    return <p>No employees found.</p>;
  }

  return (
    <div>
      <h4>Employee List</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(({ id, email, role }) => (
            <tr key={id}>
              <td>{email}</td>
              <td>{role}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
