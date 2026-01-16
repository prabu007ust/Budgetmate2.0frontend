import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import RecurringExpenses from "./pages/RecurringExpenses";
import Categories from "./pages/Categories";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/recurring-expenses" element={<RecurringExpenses />} />
        <Route path="/categories" element={<Categories />} />

      </Routes>
    </Router>
  );
}
