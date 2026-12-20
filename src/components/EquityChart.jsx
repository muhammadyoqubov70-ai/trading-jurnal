import {
  Area, AreaChart, CartesianGrid, ReferenceLine,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { calcStats, equityCurve } from "../utils/trades";

// Balans o'sishi grafigi. Kamida 2 ta savdo bo'lganda ko'rinadi.
export default function EquityChart({ trades }) {
  if (trades.length < 2) return null;

  const data = equityCurve(trades);
  const color = calcStats(trades).total >= 0 ? "#0ecb81" : "#f6465d";

  return (
    <div className="chart">
      <h2>Balans o'sishi</h2>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#2b3139" strokeDasharray="3 3" />
          <XAxis dataKey="n" stroke="#848e9c" />
          <YAxis stroke="#848e9c" width={50} />
          <ReferenceLine y={0} stroke="#848e9c" />
          <Tooltip
            contentStyle={{ background: "#181a20", border: "1px solid #2b3139" }}
            formatter={(v) => [v, "Balans"]}
            labelFormatter={(n) => `${n}-savdodan keyin`}
          />
          <Area type="monotone" dataKey="balance" stroke={color}
            strokeWidth={2} fill="url(#fill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
