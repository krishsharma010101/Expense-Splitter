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
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 ">
      <div className="bg-slate-900 w-full max-w-lg rounded-xl shadow-lg p-4 relative border border-slate-700">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-white"
        >
          ✕
        </button>

        <h3 className="text-xl font-semibold mb-4 text-slate-100">Add Expense</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="input"
              placeholder="Enter amount"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">Paid By</label>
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
            <label className="block text-sm font-medium mb-1 text-slate-300">Split Among</label>
            <div className="max-h-28 overflow-y-auto border border-slate-700 rounded p-2 space-y-1 bg-slate-800">
              {members.map(m => (
                <label key={m.userId._id} className="flex items-center gap-2 text-slate-200">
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
            <label className="block text-sm font-medium text-slate-300">Category</label>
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
            <label className="block text-sm font-medium text-slate-300">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">Description</label>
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
              className="px-4 py-2 rounded bg-slate-700 text-slate-200 hover:bg-slate-600 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded bg-violet-600 hover:bg-violet-700 text-white transition"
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

