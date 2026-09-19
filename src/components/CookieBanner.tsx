import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const KEY = "ga-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl border border-[color:var(--color-line)] bg-[color:var(--color-paper)] p-5 shadow-lg md:inset-x-auto md:right-6 md:bottom-6"
    >
      <p className="text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
        Usamos cookies essenciais para o funcionamento do site. Ao continuar,
        você concorda com nossa{" "}
        <Link to="/privacidade" className="underline underline-offset-2">
          Política de Privacidade
        </Link>
        .
      </p>
      <button type="button" className="btn-primary mt-4" onClick={accept}>
        Entendi
      </button>
    </div>
  );
}
