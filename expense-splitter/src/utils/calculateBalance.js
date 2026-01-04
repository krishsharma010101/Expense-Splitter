export function calculateBalance(expenses) {
  const balance = {};

  expenses.forEach(exp => {
    const share = exp.amount / exp.splitAmong.length;

    exp.splitAmong.forEach(user => {
      const name = user.name;
      balance[name] = (balance[name] || 0) - share;
    });

    const paidByName = exp.paidBy.name;
    balance[paidByName] =
      (balance[paidByName] || 0) + exp.amount;
  });

  return balance;
}
