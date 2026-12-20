import { useEffect, useRef } from "react";

const BASE = "https://s3.tradingview.com/external-embedding/";

// TradingView vidjetini sahifaga joylaydi.
// script: vidjet fayli nomi, config: uning sozlamalari.
export default function TradingViewWidget({ script, config }) {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    const s = document.createElement("script");
    s.src = BASE + script;
    s.async = true;
    s.innerHTML = JSON.stringify(config);
    box.appendChild(s);
    return () => {
      box.innerHTML = "";
    };
  }, [script, config]);

  return <div className="tv-widget" ref={ref} />;
}
