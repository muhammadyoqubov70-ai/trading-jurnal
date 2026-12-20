import { useState } from "react";
import useTrades from "./hooks/useTrades";
import Header from "./components/Header";
import Summary from "./components/Summary";
import Stats from "./components/Stats";
import EquityChart from "./components/EquityChart";
import TradeForm from "./components/TradeForm";
import TradeList from "./components/TradeList";
import DataTools from "./components/DataTools";
import Calculator from "./components/Calculator";
import CalendarPage from "./components/CalendarPage";
import NewsPage from "./components/NewsPage";

export default function MainApp({ user, onLogin, onLogout }) {
  const { trades, loading, error, add, update, remove, replaceAll } = useTrades(user);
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

  const isHome = tab === "home";

  return (
    <>
      <Header
        active={tab}
        onChange={setTab}
        email={user ? user.email : null}
        onLogin={onLogin}
        onLogout={onLogout}
      />
      <main className={isHome ? "wide" : ""}>
        {error && <p className="warn">Xato: {error}</p>}
        {loading && <p className="muted">Yuklanmoqda...</p>}

        {isHome && (
          <div className="terminal">
            <div className="t-full"><Summary trades={trades} /></div>
            <div className="t-full"><Stats trades={trades} /></div>
            <aside className="t-side">
              <h3 className="panel-title">Yangi savdo</h3>
              <TradeForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
              <EquityChart trades={trades} />
              <DataTools trades={trades} onImport={replaceAll} />
              {!user && (
                <p className="muted">
                  Savdolar hozir faqat shu brauzerda saqlanadi. Boshqa qurilmada ham
                  ko'rish uchun tepadagi "Kirish" orqali hisob oching.
                </p>
              )}
            </aside>
            <section className="t-main">
              <h3 className="panel-title">Savdolar</h3>
              <TradeList trades={trades} onEdit={handleEdit} onRemove={handleRemove} />
            </section>
          </div>
        )}

        {tab === "analysis" && (
          <>
            <Summary trades={trades} />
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
