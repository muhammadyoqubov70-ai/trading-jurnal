import Nav from "./Nav";

export default function Header({ active, onChange }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <img src="/trade.svg" alt="" width="26" height="26" />
          <span>Savdo jurnali</span>
        </div>
        <Nav active={active} onChange={onChange} />
      </div>
    </header>
  );
}
