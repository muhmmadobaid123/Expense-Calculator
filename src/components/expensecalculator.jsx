import './expensecalculator.css';
import React, { useState, useEffect } from "react";

const Expense = () => {
  const [salary, setSalary] = useState("");
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
    const savedSalary = JSON.parse(localStorage.getItem("salary"));

    if (savedExpenses) setExpenses(savedExpenses);
    if (savedSalary) setSalary(savedSalary);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("salary", JSON.stringify(salary));
  }, [expenses, salary]);

  const addExpense = () => {
    if (text === "" || amount === "" || Number(amount) <= 0) return;

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        text,
        amount: Number(amount),
      },
    ]);

    setText("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const totalExpense = expenses.reduce((acc, item) => acc + item.amount, 0);
  const remainingBalance = Number(salary) - totalExpense;

  return (
    <div className="container">
      <h1>Expense Calculator</h1>

      {/* Salary Input */}
      <input
        type="number"
        placeholder="Enter your salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      {/* Summary */}
      <div className="summary">
        <h3>Salary: Rs {salary || 0}</h3>
        <h3>Total Expense: Rs {totalExpense}</h3>
        <h2>
          Remaining Balance:{" "}
          <span style={{ color: remainingBalance < 0 ? "red" : "green" }}>
            Rs {remainingBalance}
          </span>
        </h2>
      </div>

      {/* Expense Form */}
      <input
        type="text"
        placeholder="Expense name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Expense amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addExpense()}
      />

      <button onClick={addExpense}>Add Expense</button>

      {/* Expense List */}
      <ul>
        {expenses.map((item) => (
          <li key={item.id}>
            {item.text} - Rs {item.amount}
            <button onClick={() => deleteExpense(item.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Expense;
