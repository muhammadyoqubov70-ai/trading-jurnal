import { useState } from "react";
import { sizeByMoney, sizeByRisk } from "../utils/calc";

const money = (n) => n.toFixed(2);
const amount = (n) => Number(n.toFixed(6)).toString();

export default function Calculator() {
  const [risk, setRisk] = useState({
    deposit: "", riskPct: "1", entry: "", stop: "", target: "",
  });
  const [cash, setCash] = useState({ money: "", entry: "" });

  const a = sizeByRisk(risk);
  const b = sizeByMoney(cash);

  const onRisk = (e) => setRisk({ ...risk, [e.target.name]: e.target.value });
  const onCash = (e) => setCash({ ...cash, [e.target.name]: e.target.value });

  const field = (state, onChange, name, label) => (
    <label>
      <small>{label}</small>
      <input name={name} type="number" step="any" min="0"
        value={state[name]} onChange={onChange} />
    </label>
  );

  return (
    <>
      <section className="card">
        <h2>Risk bo'yicha hajm</h2>
        <p className="muted">
          Stop-loss ishlasa, depozitning necha foizini yo'qotishingizni o'zingiz belgilaysiz.
        </p>
        <div className="calc-grid">
          {field(risk, onRisk, "deposit", "Depozit ($)")}
          {field(risk, onRisk, "riskPct", "Risk (%)")}
          {field(risk, onRisk, "entry", "Kirish narxi")}
          {field(risk, onRisk, "stop", "Stop-loss narxi")}
          {field(risk, onRisk, "target", "Take-profit (ixtiyoriy)")}
        </div>

        {a && (
          <div className="result">
            <div><small>Yo'nalish</small><b>{a.side.toUpperCase()}</b></div>
            <div><small>Hajm</small><b>{amount(a.qty)}</b></div>
            <div><small>Risk</small><b className="down">-{money(a.riskAmount)}$</b></div>
            <div><small>Pozitsiya qiymati</small><b>{money(a.positionValue)}$</b></div>
            {a.reward !== null && (
              <>
                <div><small>Potensial foyda</small><b className="up">+{money(a.reward)}$</b></div>
                <div><small>Risk : foyda</small><b>1 : {a.rr.toFixed(2)}</b></div>
              </>
            )}
          </div>
        )}
        {a && a.positionValue > Number(risk.deposit) && (
          <p className="warn">
            Pozitsiya qiymati depozitdan katta: buning uchun kredit yelkasi (leverage) kerak bo'ladi.
          </p>
        )}
      </section>

      <section className="card">
        <h2>Pul bo'yicha hajm</h2>
        <p className="muted">Hajm = sarflangan pul ÷ kirish narxi.</p>
        <div className="calc-grid">
          {field(cash, onCash, "money", "Sarflanadigan pul ($)")}
          {field(cash, onCash, "entry", "Kirish narxi")}
        </div>
        {b && (
          <div className="result">
            <div><small>Hajm</small><b>{amount(b.qty)}</b></div>
          </div>
        )}
      </section>

      <p className="muted">
        Hisob komissiya, spred va slippage'ni hisobga olmaydi. Bu o'quv vositasi, maslahat emas.
      </p>
    </>
  );
}
