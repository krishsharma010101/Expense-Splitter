
const BalanceList = ({ balances }) => {
  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Net Balances</h2>

      <div className="space-y-2">
        {Object.entries(balances).map(([user, amount]) => (
          <div
            key={user}
            className="flex justify-between p-2 bg-gray-50 rounded-md"
          >
            <span>{user}</span>
            <span className={amount > 0 ? "text-green-600" : "text-red-600"}>
              {amount > 0 ? `Gets ₹${amount.toFixed(2)}` : `Owes ₹${Math.abs(amount).toFixed(2)}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};


export default BalanceList;

