// src/index.js
// Entry point of React app - renders App component inside root div

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './styles/basic.css';

// Import Bootstrap CSS globally
import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
