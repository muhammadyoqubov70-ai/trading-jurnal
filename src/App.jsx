import { useState } from "react";
import useTrades from "./hooks/useTrades";
import Header from "./components/Header";
import MarketBackground from "./components/MarketBackground";
import Summary from "./components/Summary";
import Stats from "./components/Stats";
import EquityChart from "./components/EquityChart";
import TradeForm from "./components/TradeForm";
import TradeList from "./components/TradeList";
import DataTools from "./components/DataTools";
import Calculator from "./components/Calculator";
import CalendarPage from "./components/CalendarPage";
import NewsPage from "./components/NewsPage";

export default function App() {
  const { trades, add, update, remove, replaceAll } = useTrades();
  const [editing, setEditing] = useState(null);
  const [tab, setTab] = useState("home");

  const handleSubmit = (data) => {
    if (editing) update(editing.id, data);
    else add(data);
    setEditing(null);
  };

  const handleEdit = (trade) => {
    setEditing(trade);
    setTab("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRemove = (id) => {
    if (window.confirm("Savdo o'chirilsinmi?")) remove(id);
  };

  const showSummary = tab === "home" || tab === "analysis";

  return (
    <>
      <MarketBackground />
      <Header active={tab} onChange={setTab} />
      <main>
        {showSummary && <Summary trades={trades} />}

        {tab === "home" && (
          <>
            <TradeForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
            <TradeList trades={trades} onEdit={handleEdit} onRemove={handleRemove} />
            <DataTools trades={trades} onImport={replaceAll} />
          </>
        )}

        {tab === "analysis" && (
          <>
            <EquityChart trades={trades} />
            <Stats trades={trades} />
            {trades.length < 2 && <p className="muted">Grafik uchun kamida 2 ta savdo kerak.</p>}
          </>
        )}

        {tab === "calc" && <Calculator />}
        {tab === "calendar" && <CalendarPage />}
        {tab === "news" && <NewsPage />}
      </main>
    </>
  );
}
