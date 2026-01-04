export function settleBalances(balances) {
    let creditors = [];
    let debtors = [];

    for (let user in balances) {
        let amount = balances[user];
        if (amount < 0) {
            debtors.push({ user, amount: -amount })
        }
        if (amount > 0) {
            creditors.push({ user, amount })
        }
    }
    const settlements = [];
    let i = 0, j = 0;

    while (i < debtors.length && j < creditors.length) {
        let pay = Math.min(debtors[i].amount, creditors[j].amount);
        settlements.push({
            from: debtors[i].user,
            to: creditors[j].user,
            amount: pay
        });

        debtors[i].amount = debtors[i].amount - pay;
        creditors[j].amount = creditors[j].amount - pay;
        if (debtors[i].amount == 0) {
            i++;
        }
        if (creditors[j].amount == 0) {
            j++;
        }

    }
    return settlements;

}