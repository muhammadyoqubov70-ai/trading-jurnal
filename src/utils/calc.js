// Pozitsiya hajmi kalkulyatori. React bilan aloqasi yo'q.

// Riskdan hajm: stop-loss ishlasa, depozitning risk% qismini yo'qotasiz.
// Stop kirishdan past bo'lsa buy, yuqori bo'lsa sell deb olinadi.
export function sizeByRisk({ deposit, riskPct, entry, stop, target }) {
  const d = Number(deposit);
  const r = Number(riskPct);
  const e = Number(entry);
  const s = Number(stop);
  const tp = Number(target);

  if (!(d > 0 && r > 0 && e > 0 && s > 0) || e === s) return null;

  const riskAmount = (d * r) / 100;
  const distance = Math.abs(e - s);
  const qty = riskAmount / distance;
  const side = s < e ? "buy" : "sell";
  const positionValue = qty * e;

  let reward = null;
  let rr = null;
  if (tp > 0) {
    const goodSide = side === "buy" ? tp > e : tp < e;
    if (goodSide) {
      reward = qty * Math.abs(tp - e);
      rr = reward / riskAmount;
    }
  }

  return { side, riskAmount, qty, positionValue, reward, rr };
}

// Puldan hajm: sarflangan pul / kirish narxi.
export function sizeByMoney({ money, entry }) {
  const m = Number(money);
  const e = Number(entry);
  if (!(m > 0 && e > 0)) return null;
  return { qty: m / e };
}
