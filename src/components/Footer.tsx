import { Link } from "react-router-dom";
import { ASSETS, SITE } from "../data/content";

export function Footer() {
  return (
    <footer className="bg-[color:var(--color-ink)] text-white">
      <div className="container-site section-pad grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img
            src={ASSETS.logos.ga}
            alt={SITE.name}
            className="logo-img logo-img--footer brightness-0 invert"
            width={140}
            height={40}
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            Especialistas em operar franquias que transformam momentos em
            experiências memoráveis.
          </p>
        </div>

        <div>
          <p className="eyebrow text-white/50">Navegação</p>
          <ul className="mt-4 space-y-3 text-sm font-medium">
            <li>
              <Link to="/sobre" className="hover:text-[color:var(--color-flame)]">
                Sobre
              </Link>
            </li>
            <li>
              <Link
                to="/franqueado"
                className="hover:text-[color:var(--color-flame)]"
              >
                Seja um investidor
              </Link>
            </li>
            <li>
              <a href="/#presenca" className="hover:text-[color:var(--color-flame)]">
                Nossas lojas
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-white/50">Contato</p>
          <ul className="mt-4 space-y-3 text-sm font-medium">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-[color:var(--color-flame)]"
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[color:var(--color-flame)]"
              >
                {SITE.instagramHandle}
              </a>
            </li>
            <li className="text-white/70">{SITE.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.fullName}. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <Link to="/privacidade" className="hover:text-white">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="hover:text-white">
              Termos e Condições
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
