import { useEffect, useRef } from "react";

const config = {
  symbols: [
    { proName: "BINANCE:BTCUSDT", title: "Bitcoin" },
    { proName: "BINANCE:ETHUSDT", title: "Ethereum" },
    { proName: "OANDA:XAUUSD", title: "Oltin" },
    { proName: "OANDA:XAGUSD", title: "Kumush" },
    { proName: "FX:EURUSD", title: "EUR/USD" },
    { proName: "BINANCE:SOLUSDT", title: "Solana" },
  ],
  showSymbolLogo: true,
  colorTheme: "dark",
  isTransparent: true,
  displayMode: "adaptive",
  locale: "en",
};

// Tepada yuguruvchi narxlar lentasi (TradingView vidjeti).
export default function TickerTape() {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    const s = document.createElement("script");
    s.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    s.async = true;
    s.innerHTML = JSON.stringify(config);
    box.appendChild(s);
    return () => {
      box.innerHTML = "";
    };
  }, []);

  return <div className="ticker" ref={ref} />;
}
