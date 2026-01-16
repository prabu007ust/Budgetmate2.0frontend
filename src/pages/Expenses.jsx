import React, { useState, useEffect } from "react";
import { getExpenses, addExpense } from "../services/expenseService";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", category: "", date: "" });

  useEffect(() => {
    getExpenses().then(res => setExpenses(res.data));
  }, []);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    addExpense(form).then(res => {
      setExpenses(prev => [...prev, res.data]);
      setForm({ title: "", amount: "", category: "", date: "" });
    });
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ color: "#2E86C1" }}>Expenses</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} required />
        <input type="text" name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <button style={{ backgroundColor: "#2E86C1", color: "#fff" }} type="submit">Add</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#34495E", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(e => (
            <tr key={e.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td>{e.id}</td>
              <td>{e.title}</td>
              <td>₹{e.amount}</td>
              <td>{e.category}</td>
              <td>{e.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
