function ExpenseList({ transactions, onDelete }) {
  return (
    <div className="section">
      <h3 className="heading">History</h3>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <h3>No transactions yet!</h3>
          <p>Start by adding your first transaction.</p>
        </div>
      ) : (
        <ul className="list">
          {transactions.map((t) => (
            <li
              key={t.id}
              className={
                t.type === "income"
                  ? "plus-border"
                  : "minus-border"
              }
            >
              <div className="transaction-details">
                <strong>{t.title}</strong>

                <small>
                  {t.category} | {t.date}
                </small>
              </div>

              <div className="transaction-actions">
                <span className={t.type === "income" ? "plus" : "minus"}>
                  {t.type === "income" ? "+" : "-"}
                  {t.amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(t.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExpenseList;