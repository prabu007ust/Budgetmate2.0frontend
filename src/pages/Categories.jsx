import React, { useState, useEffect } from "react";
import { getCategories, addCategory } from "../services/categoryService";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [submittedId, setSubmittedId] = useState(null);

  useEffect(() => {
    getCategories().then(res => setCategories(res.data));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    addCategory(form).then(res => {
      setCategories(prev => [...prev, res.data]);
      setForm({ name: "" });
      setSubmittedId(res.data.id);
    });
  };

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ color: "#F39C12" }}>Categories</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
        <input type="text" name="name" placeholder="Category Name" value={form.name} onChange={handleChange} required style={{ padding: "8px", marginRight: "8px" }} />
        <button type="submit" style={{ padding: "8px 16px", backgroundColor: "#FFC107", color: "#fff", border: "none", cursor: "pointer" }}>Add Category</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#282c34", color: "#fff" }}>
          <tr>
            <th style={{ padding: "8px", border: "1px solid #ccc" }}>ID</th>
            <th style={{ padding: "8px", border: "1px solid #ccc" }}>Category</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id} style={{ backgroundColor: c.id === submittedId ? "#d4edda" : "#fff" }}>
              <td style={{ padding: "8px", border: "1px solid #ccc" }}>{c.id}</td>
              <td style={{ padding: "8px", border: "1px solid #ccc" }}>{c.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
