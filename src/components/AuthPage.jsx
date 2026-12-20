import { useState } from "react";
import { supabase } from "../supabase";

// Supabase xatolarini tushunarli o'zbekchaga o'giradi.
const explain = (m) => {
  const t = m.toLowerCase();
  if (t.includes("already registered")) return "Bu email bilan hisob bor. \"Kirish\" bo'limidan kiring.";
  if (t.includes("invalid login")) return "Email yoki parol noto'g'ri.";
  if (t.includes("expired") || t.includes("invalid")) return "Kod noto'g'ri yoki muddati o'tgan. Qayta yuborishni bosing.";
  if (t.includes("rate limit")) return "Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring.";
  if (t.includes("password")) return "Parol kamida 6 belgidan iborat bo'lsin.";
  if (t.includes("fetch")) return "Serverga ulanib bo'lmadi. Internet yoki VPN'ni tekshiring.";
  return m;
};

export default function AuthPage({ onBack }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [waitCode, setWaitCode] = useState(false);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const fail = (m) => setMsg({ type: "error", text: explain(m) });
  const info = (text) => setMsg({ type: "ok", text });

  const switchTo = (m) => {
    setMode(m);
    setMsg(null);
    setWaitCode(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const creds = { email: email.trim(), password };
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword(creds);
        if (error) {
          if (error.message.toLowerCase().includes("not confirmed")) {
            setWaitCode(true);
            info("Email hali tasdiqlanmagan. Emailga kelgan kodni kiriting yoki qayta yuboring.");
          } else fail(error.message);
        }
      } else {
        const { data, error } = await supabase.auth.signUp(creds);
        if (error) fail(error.message);
        else if (!data.session) {
          setWaitCode(true);
          info("Emailingizga kod yuborildi (Spam papkasini ham tekshiring). Kodni pastga yozing.");
        }
      }
    } catch (err) {
      fail(String(err.message || err));
    }
    setBusy(false);
  };

  const verify = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: code.trim(),
        type: "signup",
      });
      if (error) fail(error.message);
    } catch (err) {
      fail(String(err.message || err));
    }
    setBusy(false);
  };

  const resend = async () => {
    setMsg(null);
    const { error } = await supabase.auth.resend({ type: "signup", email: email.trim() });
    if (error) fail(error.message);
    else info("Kod qayta yuborildi.");
  };

  return (
    <div className="auth-wrap">
      <button type="button" className="ghost back" onClick={onBack}>← Saytga qaytish</button>

      {!waitCode ? (
        <form className="auth" onSubmit={submit}>
          <div className="auth-tabs">
            <button type="button" className={mode === "login" ? "chip active" : "chip"}
              onClick={() => switchTo("login")}>Kirish</button>
            <button type="button" className={mode === "signup" ? "chip active" : "chip"}
              onClick={() => switchTo("signup")}>Ro'yxatdan o'tish</button>
          </div>
          <input type="email" placeholder="Email" required autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Parol (kamida 6 belgi)" required minLength={6}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button disabled={busy}>
            {busy ? "Kuting..." : mode === "login" ? "Kirish" : "Ro'yxatdan o'tish"}
          </button>
          {msg && <p className={msg.type === "ok" ? "notice ok" : "warn"}>{msg.text}</p>}
        </form>
      ) : (
        <form className="auth" onSubmit={verify}>
          <h2>Emailni tasdiqlash</h2>
          <input type="text" inputMode="numeric" placeholder="Emaildagi kod" required
            autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} />
          <button disabled={busy}>{busy ? "Kuting..." : "Tasdiqlash"}</button>
          <button type="button" className="ghost" onClick={resend}>Kodni qayta yuborish</button>
          {msg && <p className={msg.type === "ok" ? "notice ok" : "warn"}>{msg.text}</p>}
        </form>
      )}
    </div>
  );
}
