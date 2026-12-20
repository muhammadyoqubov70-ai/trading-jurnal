import { calcExtra } from "../utils/trades";
import CountUp from "./CountUp";

export default function Stats({ trades }) {
  if (!trades.length) return null;

  const s = calcExtra(trades);
  const items = [
    ["Eng yaxshi savdo", s.best, "up"],
    ["Eng yomon savdo", s.worst, "down"],
    ["O'rtacha foyda", s.avgWin, "up"],
    ["O'rtacha zarar", s.avgLoss, "down"],
    ["Profit factor", s.profitFactor, ""],
  ];

  return (
    <div className="stats">
      {items.map(([label, value, cls]) => (
        <div key={label}>
          <small>{label}</small>
          <b className={value ? cls : ""}>
            {value === null ? "-" : <CountUp value={value} />}
          </b>
        </div>
      ))}
    </div>
  );
}
