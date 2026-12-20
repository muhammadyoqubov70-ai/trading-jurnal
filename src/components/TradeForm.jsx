import { useEffect, useState } from "react";
import { emptyForm, toForm, toTradeData } from "../utils/trades";

// editing: tahrirlanayotgan savdo yoki null.
export default function TradeForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(editing ? toForm(editing) : emptyForm);
  }, [editing]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(toTradeData(form));
    setForm(emptyForm);
  };

  const num = (name, label) => (
    <input name={name} type="number" step="any" min="0" required
      placeholder={label} value={form[name]} onChange={change} />
  );

  return (
    <form onSubmit={submit}>
      <input name="pair" placeholder="Juftlik (BTC/USDT)" required
        value={form.pair} onChange={change} />
      <select name="side" value={form.side} onChange={change}>
        <option value="buy">Buy</option>
        <option value="sell">Sell</option>
      </select>
      {num("entry", "Kirish narxi")}
      {num("exit", "Chiqish narxi")}
      {num("qty", "Hajm")}
      <input name="note" placeholder="Nega kirdim?"
        value={form.note} onChange={change} />
      <button>{editing ? "O'zgarishni saqlash" : "Savdoni saqlash"}</button>
      {editing && (
        <button type="button" className="ghost" onClick={onCancel}>
          Bekor qilish
        </button>
      )}
    </form>
  );
}
