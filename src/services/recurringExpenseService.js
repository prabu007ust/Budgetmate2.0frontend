import axios from "axios";

const BASE_URL = "http://localhost:8080/api/recurring-expenses";

export const getRecurringExpenses = () => axios.get(BASE_URL);

export const addRecurringExpense = (expense) =>
  axios.post(BASE_URL, {
    title: expense.title,
    amount: Number(expense.amount),   // 🔴 FIX
    frequency: expense.frequency,
    startDate: expense.startDate
  });

export const deleteRecurringExpense = (id) =>
  axios.delete(`${BASE_URL}/${id}`);
