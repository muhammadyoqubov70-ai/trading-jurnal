import { useRef } from "react";
import { isValidTrades } from "../utils/trades";

// Savdolarni JSON faylga saqlash va fayldan tiklash.
export default function DataTools({ trades, onImport }) {
  const fileRef = useRef(null);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(trades, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `savdolar-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!isValidTrades(data)) throw new Error("bad format");
        if (window.confirm(`${data.length} ta savdo yuklansinmi? Hozirgilari almashtiriladi.`))
          onImport(data);
      } catch {
        window.alert("Fayl noto'g'ri. Faqat shu saytdan eksport qilingan fayl kerak.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="tools">
      <button className="ghost" onClick={exportJson} disabled={!trades.length}>
        Zaxira (eksport)
      </button>
      <button className="ghost" onClick={() => fileRef.current.click()}>
        Tiklash (import)
      </button>
      <input ref={fileRef} type="file" accept=".json" hidden onChange={importJson} />
    </div>
  );
}
