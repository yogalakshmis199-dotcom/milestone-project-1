import { useState } from "react";
import AddExpense from "./component/addexpense";
import ExpenseList from "./component/expenselist";
import Summary from "./component/summary";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, title: "Groceries", amount: 50, type: "expense", category: "Food", date: "2026-12-01" },
    { id: 2, title: "Salary", amount: 2300, type: "income", category: "Others", date: "2026-12-02" },
    { id: 3, title: "Phone", amount: 1000, type: "expense", category: "Shopping", date: "2026-12-03" },
  ]);

  const addTransaction = (t) => {
    setTransactions((prev) => [...prev, t]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Expense Tracker</h1>

        <Summary transactions={transactions} />

        <ExpenseList
          transactions={transactions}
          onDelete={deleteTransaction}
        />

        <AddExpense onAdd={addTransaction} />
      </div>
    </div>
  );
}

export default App;