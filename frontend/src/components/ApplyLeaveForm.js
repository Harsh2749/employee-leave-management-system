// src/components/ApplyLeaveForm.js
// Form for employees to apply for leave

import React, { useState } from "react";
import api from "../api/axios";

function ApplyLeaveForm({ onAdd }) {
  const [type, setType] = useState("SICK");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const leaveTypes = ["SICK", "CASUAL", "EARNED", "OTHER"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!startDate || !endDate) {
      setError("Please select start and end dates.");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setError("Start date cannot be after end date.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/leaves", {
        type,
        startDate,
        endDate,
      });
      onAdd(response.data);
      setType("SICK");
      setStartDate("");
      setEndDate("");
    } catch (err) {
      setError("Failed to apply for leave. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h4>Apply for Leave</h4>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="type" className="form-label">
            Leave Type
          </label>
          <select
            id="type"
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            {leaveTypes.map((lt) => (
              <option key={lt} value={lt}>
                {lt}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="startDate" className="form-label">
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="endDate" className="form-label">
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Applying..." : "Apply Leave"}
        </button>
      </form>
    </div>
  );
}

export default ApplyLeaveForm;
