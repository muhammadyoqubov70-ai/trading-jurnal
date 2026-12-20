import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase";

const KEY = "trades";

const loadLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

const today = () => new Date().toLocaleDateString("ru-RU");

// Bazadagi qator -> saytdagi savdo.
const fromRow = (r) => ({
  id: r.id,
  pair: r.pair,
  side: r.side,
  entry: Number(r.entry),
  exit: Number(r.exit_price),
  qty: Number(r.qty),
  note: r.note || "",
  date: r.trade_date.split("-").reverse().join("."),
});

// Saytdagi savdo -> bazaga yoziladigan qator.
const toRow = (t) => ({
  pair: t.pair,
  side: t.side,
  entry: t.entry,
  exit_price: t.exit,
  qty: t.qty,
  note: t.note || "",
});

// "20.12.2026" -> "2026-12-20" (import qilingan savdolar uchun).
const parseDate = (d) => {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(d || "");
  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
};

// user bo'lsa savdolar Supabase bazasida, bo'lmasa shu brauzerda saqlanadi.
export default function useTrades(user) {
  const userId = user ? user.id : null;
  const [trades, setTrades] = useState(() => (userId ? [] : loadLocal()));
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data, error: err } = await supabase
      .from("trades")
      .select("*")
      .order("created_at", { ascending: false });
    if (err) setError(err.message);
    else {
      setTrades(data.map(fromRow));
      setError("");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (userId) {
      setLoading(true);
      load();
    } else {
      setTrades(loadLocal());
      setLoading(false);
      setError("");
    }
  }, [userId, load]);

  const saveLocal = (list) => {
    setTrades(list);
    localStorage.setItem(KEY, JSON.stringify(list));
  };

  const run = async (query) => {
    const { error: err } = await query;
    if (err) setError(err.message);
    await load();
  };

  const add = (data) =>
    userId
      ? run(supabase.from("trades").insert(toRow(data)))
      : saveLocal([{ ...data, id: Date.now(), date: today() }, ...trades]);

  const update = (id, data) =>
    userId
      ? run(supabase.from("trades").update(toRow(data)).eq("id", id))
      : saveLocal(trades.map((t) => (t.id === id ? { ...t, ...data } : t)));

  const remove = (id) =>
    userId
      ? run(supabase.from("trades").delete().eq("id", id))
      : saveLocal(trades.filter((t) => t.id !== id));

  // Import: hozirgi savdolar almashtiriladi.
  const replaceAll = async (list) => {
    if (!userId) {
      saveLocal(list);
      return;
    }
    const { error: delErr } = await supabase
      .from("trades")
      .delete()
      .not("id", "is", null);
    if (delErr) {
      setError(delErr.message);
      return;
    }
    const rows = list.map((t) => ({ ...toRow(t), trade_date: parseDate(t.date) }));
    await run(supabase.from("trades").insert(rows));
  };

  return { trades, loading, error, add, update, remove, replaceAll };
}
