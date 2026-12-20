import Nav from "./Nav";
import TickerTape from "./TickerTape";

export default function Header({ active, onChange, email, onLogin, onLogout }) {
  return (
    <header className="topbar">
      <TickerTape />
      <div className="topbar-inner">
        <div className="brand-row">
          <div className="brand">
            <img src="/trade.svg" alt="" width="28" height="28" />
            <span>Savdo jurnali</span>
          </div>
          {email ? (
            <button className="ghost acct" onClick={onLogout} title={email}>Chiqish</button>
          ) : (
            <button className="ghost acct" onClick={onLogin}>Kirish</button>
          )}
        </div>
        <Nav active={active} onChange={onChange} />
      </div>
    </header>
  );
}
