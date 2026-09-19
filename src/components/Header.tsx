import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ASSETS, NAV, SITE } from "../data/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const solid = scrolled || open;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 md:h-[4.25rem] transition-colors duration-300 ${
        solid
          ? "bg-[color:var(--color-paper)]/95 backdrop-blur-md border-b border-[color:var(--color-line)] text-[color:var(--color-ink)]"
          : "bg-black/35 backdrop-blur-sm border-b border-white/10 text-white"
      }`}
    >
      <div className="container-site flex h-full items-center justify-between gap-4">
        <Link
          to="/"
          className="relative z-10 flex h-11 shrink-0 items-center"
          aria-label={SITE.name}
        >
          <img
            src={ASSETS.logos.ga}
            alt={SITE.name}
            className={`logo-img logo-img--nav ${solid ? "" : "brightness-0 invert"}`}
            width={120}
            height={44}
          />
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex lg:gap-8"
          aria-label="Principal"
        >
          {NAV.map((item) =>
            item.to.includes("#") ? (
              <a
                key={item.to}
                href={item.to}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  solid
                    ? "text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-flame)]"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "text-[color:var(--color-flame)]"
                      : solid
                        ? "text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-flame)]"
                        : "text-white/90 hover:text-white"
                  }`
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            )
          )}
          <Link to="/franqueado" className="btn-primary ml-1 px-4 py-2 text-sm">
            Seja investidor
          </Link>
        </nav>

        <button
          type="button"
          className={`relative z-10 flex h-10 w-10 items-center justify-center border md:hidden ${
            solid
              ? "border-[color:var(--color-line)] bg-[color:var(--color-paper)]"
              : "border-white/30 bg-white/10"
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full transition ${solid ? "bg-[color:var(--color-ink)]" : "bg-white"} ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-full transition ${solid ? "bg-[color:var(--color-ink)]" : "bg-white"} ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full transition ${solid ? "bg-[color:var(--color-ink)]" : "bg-white"} ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`md:hidden overflow-hidden border-t bg-[color:var(--color-paper)] text-[color:var(--color-ink)] transition-[max-height] duration-300 ${
          open ? "max-h-[80vh] border-[color:var(--color-line)]" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="container-site flex flex-col py-3" aria-label="Mobile">
          {NAV.map((item) =>
            item.to.includes("#") ? (
              <a
                key={item.to}
                href={item.to}
                className="border-b border-[color:var(--color-line)] py-3 text-base font-semibold"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className="border-b border-[color:var(--color-line)] py-3 text-base font-semibold"
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            )
          )}
          <Link to="/franqueado" className="btn-primary mt-4 w-full">
            Seja investidor
          </Link>
        </nav>
      </div>
    </header>
  );
}
