import React from 'react'

const SettlementList = ({ settlements }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">
        Simplified Settlements
      </h3>

      <div className="space-y-2">
        {settlements.map((item, index) => (
          <div
            key={index}
            className="p-2 bg-gray-50 rounded-md"
          >
            <span className="font-medium">{item.from}</span>
            {" pays "}
            <span className="font-semibold text-violet-600">
              ₹{item.amount.toFixed(2)}
            </span>
            {" to "}
            <span className="font-medium">{item.to}</span>
          </div>
        ))}
      </div>
    </div>
  );
};


export default SettlementList
