import { useEffect, useRef } from "react";

const STEP = 18;
const BODY = 11;
const GREEN = "14,203,129";
const RED = "246,70,93";

// Statik fon: qizil va yashil shamlar, harakatsiz.
export default function MarketBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");

    const paint = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = Math.ceil(w / STEP) + 1;
      const list = [];
      let prev = 0;
      for (let i = 0; i < n; i++) {
        const o = prev;
        const c = o + (Math.random() - 0.49) * 2.2;
        list.push({
          o, c,
          h: Math.max(o, c) + Math.random() * 1.2,
          l: Math.min(o, c) - Math.random() * 1.2,
        });
        prev = c;
      }

      const lo = Math.min(...list.map((k) => k.l));
      const hi = Math.max(...list.map((k) => k.h));
      const top = h * 0.12;
      const bottom = h * 0.88;
      const y = (v) => bottom - ((v - lo) / (hi - lo || 1)) * (bottom - top);

      list.forEach((k, i) => {
        const x = i * STEP;
        const col = k.c >= k.o ? GREEN : RED;
        ctx.strokeStyle = `rgba(${col},.6)`;
        ctx.fillStyle = `rgba(${col},.5)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + BODY / 2, y(k.h));
        ctx.lineTo(x + BODY / 2, y(k.l));
        ctx.stroke();
        const yo = y(k.o);
        const yc = y(k.c);
        ctx.fillRect(x, Math.min(yo, yc), BODY, Math.max(2, Math.abs(yo - yc)));
      });
    };

    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, []);

  return <canvas className="market-bg" ref={ref} />;
}
