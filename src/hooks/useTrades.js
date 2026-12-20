import { useEffect, useState } from "react";

const KEY = "trades";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

// Savdolar ro'yxati va ularni localStorage'da saqlash.
export default function useTrades() {
  const [trades, setTrades] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(trades));
  }, [trades]);

  const add = (data) => {
    const date = new Date().toLocaleDateString("ru-RU");
    setTrades((prev) => [{ ...data, id: Date.now(), date }, ...prev]);
  };

  const update = (id, data) =>
    setTrades((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));

  const remove = (id) => setTrades((prev) => prev.filter((t) => t.id !== id));

  return { trades, add, update, remove, replaceAll: setTrades };
}
