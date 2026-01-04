import { useState } from "react";

const ExpenseForm = ({ setExpenses, groupId, members, onClose }) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [splitAmong, setSplitAmong] = useState([]);

  const handleCheckboxChange = (userId) => {
    setSplitAmong(prev =>
      prev.includes(userId)
        ? prev.filter(u => u !== userId)
        : [...prev, userId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !category || !date || !paidBy || splitAmong.length === 0) {
      alert("Fill all required fields");
      return;
    }

    const newExpense = {
      amount: Number(amount),
      category,
      date,
      description,
      paidBy,
      splitAmong,
      groupId
    };

    const res = await fetch("http://localhost:5000/api/expenses", {
      method: "POST",
      headers: {
        Authorization: localStorage.getItem("token"),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newExpense)
    });

    const savedExpense = await res.json();
    setExpenses(prev => [...prev, savedExpense]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 ">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-2 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h3 className="text-xl font-semibold mb-4">Add Expense</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="input"
              placeholder="Enter amount"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Paid By</label>
            <select
              value={paidBy}
              onChange={e => setPaidBy(e.target.value)}
              className="input"
            >
              <option value="">Select member</option>
              {members.map(m => (
                <option key={m.userId._id} value={m.userId._id}>
                  {m.userId.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Split Among</label>
            <div className="max-h-28 overflow-y-auto border rounded p-2 space-y-1">
              {members.map(m => (
                <label key={m.userId._id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={splitAmong.includes(m.userId._id)}
                    onChange={() => handleCheckboxChange(m.userId._id)}
                  />
                  {m.userId.name}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="input"
            >
              <option value="">Select category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Rent">Rent</option>
              <option value="Utilities">Utilities</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <input
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="input"
              placeholder="Enter Description"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded bg-purple-600 text-white"
            >
              Add Expense
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;
