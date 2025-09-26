import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";
import { v4 as uuidv4 } from "uuid"; // for unique budget IDs

export default function ExpenseTracker() {
  const [totalBudget, setTotalBudget] = useState(0);
  const [budgetInput, setBudgetInput] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("Hotel");
  const [transportType, setTransportType] = useState("Bus");
  const [userId, setUserId] = useState(null);
  const [budgetId, setBudgetId] = useState(null);
  const [city, setCity] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    const selectedCity = localStorage.getItem("selectedCity");

    if (!user) {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(user);

    // 🚫 Block admin access
    if (parsedUser.role && parsedUser.role.toLowerCase() === "admin") {
      alert("Admins are not allowed to access the Expense Tracker.");
      navigate("/"); // redirect to homepage (or "/admin" if you want)
      return;
    }

    setUserId(parsedUser.id);
    if (selectedCity) setCity(selectedCity);
  }, [navigate]);

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const savings = totalBudget - totalSpent;

  // ---- Set Budget ----
  const handleSetBudget = () => {
    const parsedBudget = parseFloat(budgetInput);
    if (isNaN(parsedBudget) || parsedBudget <= 0) {
      alert("Please enter a valid positive number for the budget.");
      return;
    }
    if (parsedBudget > 10000000) {
      alert("Maximum allowed budget is ₹1 Crore.");
      return;
    }
    setTotalBudget(parsedBudget);
    setBudgetId(uuidv4()); // generate unique budgetId
  };

  // ---- Clear Budget ----
  const handleClearBudget = () => {
    if (
      window.confirm(
        "Are you sure you want to clear the budget and all expenses?"
      )
    ) {
      setTotalBudget(0);
      setBudgetInput("");
      setExpenses([]);
      setBudgetId(null);
      setExpenseTitle("");
      setExpenseAmount("");
      setExpenseCategory("Hotel");
      setTransportType("Bus");
      localStorage.removeItem("budgetId"); // also clear from storage
    }
  };

  // ---- Add Expense ----
  const handleAddExpense = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(expenseAmount);
    if (parsedAmount > savings) {
      alert("Cannot add expense: exceeds remaining budget.");
      return;
    }
    if (!expenseTitle || isNaN(parsedAmount) || !expenseCategory) {
      alert("Please fill in all fields correctly.");
      return;
    }

    const categoryWithSub =
      expenseCategory === "Transport"
        ? `${expenseCategory} - ${transportType}`
        : expenseCategory;

    const newExpense = {
      budgetId: budgetId,
      title: expenseTitle,
      category: categoryWithSub,
      amount: parsedAmount,
    };

    setExpenses([...expenses, newExpense]);
    setExpenseTitle("");
    setExpenseAmount("");
    setExpenseCategory("Hotel");
    setTransportType("Bus");
  };

  // ---- Save All Expenses ----
  const handleSaveAllExpenses = async () => {
    if (!userId || !budgetId) {
      alert("User or budget ID not found!");
      return;
    }
    if (expenses.length === 0) {
      alert("No expenses to save!");
      return;
    }

    const payload = {
      userId: userId,
      budgetId: budgetId,
      expenses: expenses,
      mainBudget: totalBudget,
      totalSpent: totalSpent,
      savings: savings,
      city: city,
    };

    try {
      await axios.post("http://localhost:8080/expenses/", payload);
      localStorage.setItem("budgetId", budgetId);
      alert("Expenses saved successfully!");
      navigate("/flight-search"); // redirect after saving
    } catch (error) {
      console.error(error);
      alert("Failed to save expenses.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-4">Travel Expense Tracker</h1>

        {/* Budget Section */}
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">Set Your Budget</h4>
            <div className="input-group mb-2">
              <span className="input-group-text">₹</span>
              <input
                type="number"
                className="form-control"
                placeholder="e.g., 50000"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
              />
              <button
                className="btn btn-dark"
                onClick={handleSetBudget}
                disabled={budgetId !== null}
              >
                Set Budget
              </button>
              {budgetId !== null && (
                <button
                  className="btn btn-outline-danger ms-2"
                  onClick={handleClearBudget}
                >
                  Clear Budget
                </button>
              )}
            </div>
            {totalBudget > 0 && (
              <p>
                <strong>Budget Set:</strong> ₹{totalBudget.toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {/* Expense Section */}
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">Add New Expense</h4>
            <form onSubmit={handleAddExpense}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Expense title"
                  value={expenseTitle}
                  onChange={(e) => setExpenseTitle(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3 input-group">
                <span className="input-group-text">₹</span>
                <input
                  type="number"
                  className="form-control"
                  placeholder="0.00"
                  value={expenseAmount}
                  onChange={(e) => setExpenseAmount(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <select
                  className="form-select mb-2"
                  value={expenseCategory}
                  onChange={(e) => setExpenseCategory(e.target.value)}
                  required
                >
                  <option value="Hotel">🏨 Hotel</option>
                  <option value="Transport">🚕 Transport</option>
                  <option value="Accommodation">🏨 Accommodation</option>
                  <option value="Shopping">🛍️ Shopping</option>
                  <option value="Entertainment">🎟️ Entertainment</option>
                  <option value="Other">Misc</option>
                </select>
                {expenseCategory === "Transport" && (
                  <select
                    className="form-select"
                    value={transportType}
                    onChange={(e) => setTransportType(e.target.value)}
                    required
                  >
                    <option value="Bus">🚌 Bus</option>
                    <option value="Flight">✈️ Flight</option>
                    <option value="Train">🚆 Train</option>
                  </select>
                )}
              </div>
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={budgetId === null}
              >
                Add Expense
              </button>
            </form>
          </div>
        </div>

        {/* Expense List */}
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">Expense List</h4>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((exp, index) => (
                    <tr key={index}>
                      <td>{exp.title}</td>
                      <td>{exp.category}</td>
                      <td>₹{exp.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan="2" className="text-end">
                      Total Spent:
                    </th>
                    <th>₹{totalSpent.toFixed(2)}</th>
                  </tr>
                  <tr>
                    <th colSpan="2" className="text-end">
                      Balance:
                    </th>
                    <th>₹{savings.toFixed(2)}</th>
                  </tr>
                </tfoot>
              </table>
            </div>
            <button
              className="btn btn-success w-100 mt-3 mb-2"
              onClick={handleSaveAllExpenses}
              disabled={expenses.length === 0 || budgetId === null}
            >
              Save and Finish
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
