import React, { useEffect, useState } from "react";
import axios from "axios";
import Expenses from "./Expenses";
import RecurringExpenses from "./RecurringExpenses";

export default function Dashboard() {
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [totalRecurring, setTotalRecurring] = useState(0);

  // Fetch Expenses
  useEffect(() => {
    axios.get("http://localhost:8080/api/expenses").then(res => {
      const sum = res.data.reduce((acc, e) => acc + Number(e.amount), 0);
      setTotalExpenses(sum);
    });
  }, []);

  // Fetch Recurring Expenses
  useEffect(() => {
    axios.get("http://localhost:8080/api/recurring-expenses").then(res => {
      const sum = res.data.reduce((acc, e) => acc + Number(e.amount), 0);
      setTotalRecurring(sum);
    });
  }, []);

  const grandTotal = totalExpenses + totalRecurring;

  return (
    <div style={{ padding: "24px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#34495E" }}>
        BudgetMate Dashboard
      </h1>

      {/* SUMMARY */}
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        margin: "20px 0",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        <div style={{
          flex: "1 1 200px",
          padding: "20px",
          background: "#3498DB",
          color: "#fff",
          borderRadius: "10px",
          textAlign: "center",
          fontWeight: "bold"
        }}>
          Total Expenses: ₹{totalExpenses}
        </div>

        <div style={{
          flex: "1 1 200px",
          padding: "20px",
          background: "#F39C12",
          color: "#fff",
          borderRadius: "10px",
          textAlign: "center",
          fontWeight: "bold"
        }}>
          Total Recurring: ₹{totalRecurring}
        </div>

        <div style={{
          flex: "1 1 200px",
          padding: "20px",
          background: "#2ECC71",
          color: "#fff",
          borderRadius: "10px",
          textAlign: "center",
          fontWeight: "bold"
        }}>
          Grand Total: ₹{grandTotal}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
        <div style={{
          flex: "1 1 48%",
          minWidth: "300px",
          backgroundColor: "#f4f6f8",
          padding: "16px",
          borderRadius: "8px"
        }}>
          <Expenses />
        </div>

        <div style={{
          flex: "1 1 48%",
          minWidth: "300px",
          backgroundColor: "#fdf6f0",
          padding: "16px",
          borderRadius: "8px"
        }}>
          <RecurringExpenses />
        </div>
      </div>
    </div>
  );
}
