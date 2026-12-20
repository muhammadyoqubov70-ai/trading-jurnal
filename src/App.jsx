import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import MarketBackground from "./components/MarketBackground";
import Splash from "./components/Splash";
import AuthPage from "./components/AuthPage";
import MainApp from "./MainApp";

export default function App() {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (s) setAuthOpen(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <>
      {splash && <Splash onDone={() => setSplash(false)} />}
      <MarketBackground />
      {ready &&
        (authOpen && !session ? (
          <AuthPage onBack={() => setAuthOpen(false)} />
        ) : (
          <MainApp
            user={session ? session.user : null}
            onLogin={() => setAuthOpen(true)}
            onLogout={() => supabase.auth.signOut()}
          />
        ))}
    </>
  );
}
