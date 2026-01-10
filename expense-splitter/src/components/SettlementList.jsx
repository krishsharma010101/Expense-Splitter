import React from "react";

const SettlementList = ({ settlements }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3 text-slate-100">
        Simplified Settlements
      </h3>

      <div className="space-y-2">
        {settlements.map((item, index) => (
          <div
            key={index}
            className="p-3 rounded-md bg-slate-800 border border-slate-700"
          >
            <span className="font-medium text-slate-200">{item.from}</span>
            <span className="text-slate-400"> pays </span>

            <span className="font-semibold text-violet-400">
              ₹{item.amount.toFixed(2)}
            </span>

            <span className="text-slate-400"> to </span>
            <span className="font-medium text-slate-200">{item.to}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettlementList;

