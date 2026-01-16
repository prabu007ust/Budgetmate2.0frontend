// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "16px", backgroundColor: "#282c34", color: "#fff" }}>
      <h1 style={{ display: "inline", marginRight: "24px" }}>BudgetMate</h1>
      <Link style={{ margin: "0 12px", color: "#61dafb", textDecoration: "none" }} to="/">Dashboard</Link>
      <Link style={{ margin: "0 12px", color: "#61dafb", textDecoration: "none" }} to="/expenses">Expenses</Link>
      <Link style={{ margin: "0 12px", color: "#61dafb", textDecoration: "none" }} to="/recurring-expenses">Recurring</Link>
      <Link style={{ margin: "0 12px", color: "#61dafb", textDecoration: "none" }} to="/categories">Categories</Link>

    </nav>
  );
}
