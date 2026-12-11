import { useState } from "react";

function AddExpense({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Please enter a description";
    }

    if (!amount || Number(amount) <= 0) {
      newErrors.amount = "Amount must be greater than zero";
    }

    if (!type) {
      newErrors.type = "Please select Income or Expense";
    }

    if (!category) {
      newErrors.category = "Please select a category";
    }

    if (!date) {
      newErrors.date = "Please select a date";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onAdd({
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
    });

    // Clear form after successful submission
    setTitle("");
    setAmount("");
    setType("");
    setCategory("");
    setDate("");
    setErrors({});
  };

  return (
    <div className="section">
      <h3 className="heading">Add new transaction</h3>

      <form className="form" onSubmit={handleSubmit}>

        <label>Description</label>
        <input
          type="text"
          placeholder="Enter description..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <small className="error">{errors.title}</small>}

        <label>Amount</label>
        <input
          type="number"
          placeholder="Enter amount..."
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        {errors.amount && <small className="error">{errors.amount}</small>}

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Travel">Travel</option>
          <option value="Education">Education</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Bills">Bills</option>
          <option value="Others">Others</option>
        </select>
        {errors.category && (
          <small className="error">{errors.category}</small>
        )}

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {errors.date && <small className="error">{errors.date}</small>}

        <label className="radio">
          <input
            type="radio"
            name="type"
            checked={type === "income"}
            onChange={() => setType("income")}
          />
          Income
        </label>

        <label className="radio">
          <input
            type="radio"
            name="type"
            checked={type === "expense"}
            onChange={() => setType("expense")}
          />
          Expense
        </label>

        {errors.type && <small className="error">{errors.type}</small>}

        <button type="submit">Add transaction</button>

      </form>
    </div>
  );
}

export default AddExpense;