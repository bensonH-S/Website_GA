import { useState, type FormEvent } from "react";
import {
  EXPERIENCE_OPTIONS,
  INVESTMENT_OPTIONS,
} from "../data/content";
import { sendContact } from "../lib/api";
import { Reveal } from "../lib/motion";

const initial = {
  name: "",
  email: "",
  phone: "",
  city: "",
  investment: "",
  experience: "",
  message: "",
};

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await sendContact(form);
      setStatus("ok");
      setForm(initial);
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível enviar a mensagem."
      );
    }
  }

  return (
    <section
      id="contato"
      className={`section-pad ${compact ? "bg-[color:var(--color-paper-deep)]" : "bg-[color:var(--color-ink)] text-white"}`}
    >
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <Reveal>
          <p className={`eyebrow ${compact ? "" : "text-white/50"}`}>
            Próximo passo
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.8rem,4vw,3rem)] leading-tight">
            Seja um investidor
          </h2>
          <p
            className={`mt-4 max-w-md text-base leading-relaxed ${
              compact ? "text-[color:var(--color-muted)]" : "text-white/65"
            }`}
          >
            Junte-se ao Grupo Alvim e tenha o suporte de quem entende de fast
            food como ninguém. Preencha o formulário e nossa equipe entrará em
            contato.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            className={`grid gap-4 p-6 md:p-8 ${
              compact
                ? "border border-[color:var(--color-line)] bg-white"
                : "bg-white text-[color:var(--color-ink)]"
            }`}
          >
            {status === "ok" ? (
              <div className="py-10 text-center">
                <p className="font-display text-3xl text-[color:var(--color-flame)]">
                  Formulário enviado!
                </p>
                <p className="mt-3 text-[color:var(--color-muted)]">
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </p>
                <button
                  type="button"
                  className="btn-primary mt-8"
                  onClick={() => setStatus("idle")}
                >
                  Enviar outro
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="field">
                    Nome *
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                    />
                  </label>
                  <label className="field">
                    E-mail *
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                    />
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="field">
                    Telefone *
                    <input
                      required
                      name="phone"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                    />
                  </label>
                  <label className="field">
                    Cidade
                    <input
                      name="city"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, city: e.target.value }))
                      }
                    />
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="field">
                    Capital disponível para investir *
                    <select
                      required
                      name="investment"
                      value={form.investment}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, investment: e.target.value }))
                      }
                    >
                      <option value="">Selecione</option>
                      {INVESTMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    Experiência no setor
                    <select
                      name="experience"
                      value={form.experience}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, experience: e.target.value }))
                      }
                    >
                      <option value="">Selecione</option>
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="field">
                  Mensagem
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                </label>

                {status === "error" && (
                  <p className="text-sm text-[color:var(--color-flame)]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary mt-2 w-full md:w-auto"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Enviando..." : "Enviar Formulário"}
                </button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
