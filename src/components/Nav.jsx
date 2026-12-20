const TABS = [
  { id: "home", label: "Bosh sahifa" },
  { id: "analysis", label: "Tahlil" },
  { id: "calc", label: "Kalkulyator" },
  { id: "calendar", label: "Kalendar" },
  { id: "news", label: "Yangiliklar" },
];

export default function Nav({ active, onChange }) {
  return (
    <nav>
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={active === tab.id ? "tab active" : "tab"}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
