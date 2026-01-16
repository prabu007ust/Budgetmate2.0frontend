import React, { useState, useEffect } from "react";
import { getRecurringExpenses, addRecurringExpense } from "../services/recurringExpenseService";

export default function RecurringExpenses() {
  const [recurring, setRecurring] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", frequency: "Monthly", startDate: "" });

  useEffect(() => {
    getRecurringExpenses().then(res => setRecurring(res.data));
  }, []);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    addRecurringExpense(form).then(res => {
      setRecurring(prev => [...prev, res.data]);
      setForm({ title: "", amount: "", frequency: "Monthly", startDate: "" });
    });
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ color: "#E67E22" }}>Recurring Expenses</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} required />
        <select name="frequency" value={form.frequency} onChange={handleChange}>
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
        <button style={{ backgroundColor: "#E67E22", color: "#fff" }} type="submit">Add</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#2C3E50", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Amount</th>
            <th>Frequency</th>
            <th>Start Date</th>
          </tr>
        </thead>
        <tbody>
          {recurring.map(r => (
            <tr key={r.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td>{r.id}</td>
              <td>{r.title}</td>
              <td>₹{r.amount}</td>
              <td>{r.frequency}</td>
              <td>{r.startDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
