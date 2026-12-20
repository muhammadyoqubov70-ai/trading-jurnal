import { calcExtra } from "../utils/trades";

const fmt = (n) => n.toFixed(2);

export default function Stats({ trades }) {
  if (!trades.length) return null;

  const s = calcExtra(trades);
  const items = [
    ["Eng yaxshi savdo", fmt(s.best), "up"],
    ["Eng yomon savdo", fmt(s.worst), "down"],
    ["O'rtacha foyda", fmt(s.avgWin), "up"],
    ["O'rtacha zarar", fmt(s.avgLoss), "down"],
    ["Profit factor", s.profitFactor === null ? "-" : fmt(s.profitFactor), ""],
  ];

  return (
    <div className="stats">
      {items.map(([label, value, cls]) => (
        <div key={label}>
          <small>{label}</small>
          <b className={parseFloat(value) ? cls : ""}>{value}</b>
        </div>
      ))}
    </div>
  );
}
