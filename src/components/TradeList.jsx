import { profit } from "../utils/trades";

export default function TradeList({ trades, onEdit, onRemove }) {
  if (!trades.length)
    return <p className="empty">Hali savdo yo'q. Birinchi savdoingizni kiriting.</p>;

  return (
    <ul>
      {trades.map((t) => {
        const p = profit(t);
        return (
          <li key={t.id} className={p >= 0 ? "trade win" : "trade loss"}>
            <div>
              <b>{t.pair}</b>
              <span className={`badge ${t.side}`}>{t.side.toUpperCase()}</span>
              <small>{t.date} · {t.entry} → {t.exit} · hajm {t.qty}</small>
              {t.note && <small>{t.note}</small>}
            </div>
            <span className={p >= 0 ? "up" : "down"}>
              {p > 0 ? "+" : ""}{p.toFixed(2)}
            </span>
            <button className="ghost" onClick={() => onEdit(t)}>Tahrirlash</button>
            <button className="ghost" onClick={() => onRemove(t.id)}>O'chirish</button>
          </li>
        );
      })}
    </ul>
  );
}
