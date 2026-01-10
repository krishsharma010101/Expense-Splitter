const BalanceList = ({ balances }) => {
  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3 text-slate-100">
        Net Balances
      </h2>

      <div className="space-y-2">
        {Object.entries(balances).map(([user, amount]) => (
          <div
            key={user}
            className="flex justify-between items-center
                       p-2 rounded-md
                       bg-slate-800 border border-slate-700"
          >
            <span className="text-slate-200">{user}</span>

            <span
              className={
                amount > 0
                  ? "text-green-400 font-medium"
                  : "text-red-400 font-medium"
              }
            >
              {amount > 0
                ? `Gets ₹${amount.toFixed(2)}`
                : `Owes ₹${Math.abs(amount).toFixed(2)}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BalanceList;
