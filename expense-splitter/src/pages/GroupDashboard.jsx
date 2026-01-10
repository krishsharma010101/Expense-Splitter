import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { calculateBalance } from "../utils/calculateBalance";
import { settleBalances } from "../utils/SettleBalances";

import BalanceList from "../components/BalanceList";
import SettlementList from "../components/SettlementList";
import ExpenseForm from "../components/ExpenseForm";
import AddMember from "../components/AddMember";
import MembersList from "../components/MembersList";

const GroupDashboard = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [members, setMembers] = useState([]);

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showBalance, setShowBalance] = useState(false);
  const [showSettlements, setShowSettlements] = useState(false);
  const [showHistory, setShowHistory] = useState(true);

  const userId = localStorage.getItem("userId");

  const deleteExpense = async (expenseId) => {
  if (!window.confirm("Delete this expense?")) return;

  const res = await fetch(
    `http://localhost:5000/api/expenses/${expenseId}`,
    {
      method: "DELETE",
      headers: { Authorization: localStorage.getItem("token") }
    }
  );

  const data = await res.json();
  if (!res.ok) {
    alert(data.msg);
    return;
  }
  setExpenses(prev => prev.filter(e => e._id !== expenseId));
};
const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });


  useEffect(() => {
    fetch(`http://localhost:5000/api/expenses?groupId=${groupId}`, {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(setExpenses);
  }, [groupId]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/groups/${groupId}/members`, {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(setMembers);
  }, [groupId]);

  const balances = calculateBalance(expenses);
  const settlements = settleBalances(balances);

  const deleteGroup = async () => {
    if (!window.confirm("Are you sure? This will permanently delete the group.")) return;

    const res = await fetch(`http://localhost:5000/api/groups/${groupId}`, {
      method: "DELETE",
      headers: { Authorization: localStorage.getItem("token") }
    });

    const data = await res.json();
    if (!res.ok) return alert(data.msg);

    navigate("/groups");
  };

  
  return (
  <div className="flex flex-col md:flex-row min-h-screen bg-transparent">

    
    <div className="w-full md:w-1/4 border-b md:border-b-0 md:border-r border-slate-700 p-4 flex flex-col bg-slate-900">
      <h2 className="text-xl font-bold mb-4 text-slate-100">
        Members
      </h2>

      <AddMember groupId={groupId} setMembers={setMembers} />

      <div className="mt-4 flex-1 overflow-y-auto">
        <MembersList
          groupId={groupId}
          members={members}
          userId={userId}
          setMembers={setMembers}
        />
      </div>

      <button onClick={deleteGroup} className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md transition">
        Delete Group
      </button>
    </div>

    
    <div className="flex-1 p-6 overflow-y-auto bg-transparent">

      
      <div className="flex flex-col gap-3 mb-6 md:flex-row">
        <button onClick={() => setShowExpenseForm(prev => !prev)} className="button">
          + Add Expense
        </button>

        <button onClick={() => {
            setShowBalance(true);
            setShowSettlements(false);
            setShowHistory(false);
          }}
          className="button"
        >
          Net Balance
        </button>

        <button
          onClick={() => {
            setShowSettlements(true);
            setShowBalance(false);
            setShowHistory(false);
          }}
          className="button"
        >
          Settle
        </button>

        <button
          onClick={() => {
            setShowHistory(true);
            setShowBalance(false);
            setShowSettlements(false);
          }}
          className="button"
        >
          Expense History
        </button>
      </div>

      
      {showExpenseForm && (
        <ExpenseForm
          setExpenses={setExpenses}
          groupId={groupId}
          members={members}
          onClose={() => setShowExpenseForm(false)}
        />
      )}

      
      {showHistory && (
        <div className="space-y-4">
          {expenses.map(exp => {
            const share = exp.amount / exp.splitAmong.length;

            return (
              <div key={exp._id} className="card">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-slate-100">
                      {exp.paidBy.name} paid ₹{exp.amount.toFixed(2)}
                    </p>
                    <p className="text-sm text-slate-400">
                      {exp.category} • {formatDate(exp.date)}
                    </p>
                  </div>

                  {exp.paidBy._id === userId && (
                    <button
                      onClick={() => deleteExpense(exp._id)}
                      className="text-red-400 text-sm hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </div>

                <div className="mt-3 ml-3 text-sm text-slate-400 space-y-1">
                  {exp.splitAmong
                    .filter(u => u._id !== exp.paidBy._id)
                    .map(u => (
                      <p key={u._id}>
                        • {u.name} owes ₹{share.toFixed(2)}
                      </p>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showBalance && <BalanceList balances={balances} />}
      {showSettlements && <SettlementList settlements={settlements} />}
    </div>
  </div>
);

};

export default GroupDashboard;
