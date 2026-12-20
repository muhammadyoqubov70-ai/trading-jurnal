import { useEffect, useRef, useState } from "react";

const DURATION = 900;

// Raqam 0 dan (yoki oldingi qiymatdan) yangisiga sanab o'tadi.
export default function CountUp({ value, digits = 2, plus = false }) {
  const [shown, setShown] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      from.current = value;
      setShown(value);
      return undefined;
    }
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = start + (value - start) * eased;
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <>
      {plus && shown > 0.004 ? "+" : ""}
      {shown.toFixed(digits)}
    </>
  );
}
