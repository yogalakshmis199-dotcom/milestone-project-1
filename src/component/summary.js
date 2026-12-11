const fmt = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Summary({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="section">
      <h4 className="balance-label">YOUR BALANCE</h4>
      <h2 className="balance">{fmt(income - expense)}</h2>

      <div className="inc-exp">
        <div>
          <h4>INCOME</h4>
          <p className="money plus">{fmt(income)}</p>
        </div>
        <div className="divider"></div>
        <div>
          <h4>EXPENSE</h4>
          <p className="money minus">{fmt(expense)}</p>
        </div>
      </div>
    </div>
  );
}

export default Summary;