import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function BudgetList() {
  const [budgets, setBudgets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    } else {
      const id = JSON.parse(user).id;
      fetchBudgets(id);
    }
  }, [navigate]);

  const fetchBudgets = async (id) => {
    try {
      const res = await axios.get("http://localhost:8080/expenses/");
      const allExpenses = res.data.allExpenses;

      // Filter only current user's expenses
      const userExpenses = allExpenses.filter((exp) => exp.userId === id);

      // Group by budgetId
      const grouped = userExpenses.reduce((acc, exp) => {
        const key = exp.budgetId;
        if (!acc[key]) acc[key] = { ...exp, expenses: [] };
        acc[key].expenses.push({
          title: exp.title,
          category: exp.category,
          amount: exp.amount,
        });
        return acc;
      }, {});

      setBudgets(Object.values(grouped));
    } catch (err) {
      console.error(err);
      alert("Failed to fetch budgets.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-4">Your Budgets</h1>
        <div className="table-responsive">
          <table className="table table-hover table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Budget Date</th>
                <th>Main Budget</th>
                <th>Total Spent</th>
                <th>Balance</th>
                <th>Expenses</th>
                <th>Destination</th>
              </tr>
            </thead>
            <tbody>
              {budgets.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No budgets found.
                  </td>
                </tr>
              ) : (
                budgets.map((budget, idx) => (
                  <tr key={idx}>
                    <td>{budget.createdDate || "N/A"}</td>
                    <td>₹{budget.mainBudget?.toFixed(2) || 0}</td>
                    <td>₹{budget.totalSpent?.toFixed(2) || 0}</td>
                    <td>₹{budget.savings?.toFixed(2) || 0}</td>
                    <td>
                      {budget.expenses && budget.expenses.length > 0
                        ? budget.expenses
                            .map(
                              (e) => `${e.category} – ${e.title} (₹${e.amount})`
                            )
                            .join(", ")
                        : "-"}
                    </td>
                    <td>{budget.city || "N/A"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
