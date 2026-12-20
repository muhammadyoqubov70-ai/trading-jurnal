import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { calcStats, equityCurve } from "../utils/trades";

export default function Summary({ trades }) {
  const { total, winRate } = calcStats(trades);
  const color = total >= 0 ? "#0ecb81" : "#f6465d";
  const data = equityCurve(trades);

  return (
    <section className="hero">
      <div className="hero-text">
        <small>Umumiy natija</small>
        <p className={total >= 0 ? "total up" : "total down"}>
          {total > 0 ? "+" : ""}{total.toFixed(2)}
        </p>
        <p className="muted">{trades.length} ta savdo · win rate {winRate}%</p>
      </div>
      {data.length >= 2 && (
        <div className="spark">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="balance" stroke={color}
                strokeWidth={2} fill="url(#spark)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
