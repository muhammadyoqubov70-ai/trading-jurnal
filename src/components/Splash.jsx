import { useEffect, useState } from "react";

// wt/wh: pilik (soya) joyi va balandligi, bt/bh: sham tanasi joyi va balandligi (px).
const CANDLES = [
  { up: false, wt: 28, wh: 62, bt: 38, bh: 30 },
  { up: false, wt: 42, wh: 52, bt: 52, bh: 26 },
  { up: true, wt: 34, wh: 60, bt: 46, bh: 34 },
  { up: true, wt: 18, wh: 66, bt: 26, bh: 44 },
  { up: false, wt: 14, wh: 50, bt: 22, bh: 24 },
  { up: true, wt: 2, wh: 70, bt: 10, bh: 50 },
];

export default function Splash({ onDone }) {
  const [out, setOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 2000);
    const t2 = setTimeout(onDone, 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div className={out ? "splash out" : "splash"}>
      <div className="splash-candles">
        {CANDLES.map((c, i) => (
          <div
            key={i}
            className={c.up ? "sc up" : "sc down"}
            style={{
              "--d": `${i * 0.16}s`,
              "--wt": `${c.wt}px`,
              "--wh": `${c.wh}px`,
              "--bt": `${c.bt}px`,
              "--bh": `${c.bh}px`,
            }}
          >
            <i className="wick" />
            <b className="body" />
          </div>
        ))}
      </div>
      <div className="splash-title">Savdo jurnali</div>
      <div className="splash-bar" />
    </div>
  );
}
