// Hisob-kitob va yordamchi funksiyalar. React bilan aloqasi yo'q.

export const emptyForm = { pair: "", side: "buy", entry: "", exit: "", qty: "", note: "" };

// Foyda = (chiqish - kirish) * hajm. Sell bo'lsa teskarisi.
// Komissiya hisobga olinmagan.
export const profit = (t) =>
  (t.exit - t.entry) * t.qty * (t.side === "buy" ? 1 : -1);

export function calcStats(trades) {
  const total = trades.reduce((sum, t) => sum + profit(t), 0);
  const wins = trades.filter((t) => profit(t) > 0).length;
  const winRate = trades.length ? Math.round((wins / trades.length) * 100) : 0;
  return { total, wins, winRate };
}

// Importdan oldin fayl to'g'ri formatda ekanini tekshiradi.
export const isValidTrades = (data) =>
  Array.isArray(data) &&
  data.every(
    (t) =>
      t && t.id &&
      typeof t.entry === "number" &&
      typeof t.exit === "number" &&
      typeof t.qty === "number"
  );

export const toForm = (t) => ({
  pair: t.pair, side: t.side, entry: t.entry,
  exit: t.exit, qty: t.qty, note: t.note || "",
});

export const toTradeData = (form) => ({
  ...form,
  entry: Number(form.entry),
  exit: Number(form.exit),
  qty: Number(form.qty),
});

// Balans o'sishi: har savdodan keyingi jami natija (eskisidan yangisiga).
export function equityCurve(trades) {
  let sum = 0;
  return [...trades].reverse().map((t, i) => {
    sum += profit(t);
    return { n: i + 1, balance: Number(sum.toFixed(2)) };
  });
}

// Qo'shimcha ko'rsatkichlar.
export function calcExtra(trades) {
  const list = trades.map(profit);
  const wins = list.filter((p) => p > 0);
  const losses = list.filter((p) => p < 0);
  const sum = (a) => a.reduce((s, p) => s + p, 0);
  const avg = (a) => (a.length ? sum(a) / a.length : 0);
  const grossLoss = Math.abs(sum(losses));
  return {
    best: wins.length ? Math.max(...wins) : 0,
    worst: losses.length ? Math.min(...losses) : 0,
    avgWin: avg(wins),
    avgLoss: avg(losses),
    profitFactor: grossLoss ? sum(wins) / grossLoss : null,
  };
}
