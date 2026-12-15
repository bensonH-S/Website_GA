require("dotenv").config();
const express = require("express");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;
const rootDir = __dirname;
const assetsDir = path.join(rootDir, "assets");

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json({ limit: "32kb" }));

app.use(
  "/assets",
  express.static(assetsDir, {
    maxAge: process.env.NODE_ENV === "production" ? "1h" : 0,
    setHeaders(res, filePath) {
      if (filePath.endsWith(".css")) {
        res.setHeader("Content-Type", "text/css; charset=utf-8");
        if (
          filePath.endsWith("site-custom.css") ||
          filePath.endsWith("overrides.css") ||
          filePath.endsWith("typography-responsive.css") ||
          filePath.endsWith("legal.css") ||
          filePath.endsWith("impact.css") ||
          filePath.endsWith("estudio.css") ||
          filePath.endsWith("impacto.css")
        ) {
          res.setHeader("Cache-Control", "no-cache");
        }
      } else if (filePath.endsWith(".js")) {
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        if (
          filePath.endsWith("index-CgtScmUm.js") ||
          filePath.endsWith("site-scroll.js") ||
          filePath.endsWith("site-mobile.js") ||
          filePath.endsWith("cookies.js") ||
          filePath.endsWith("impact.js") ||
          filePath.endsWith("estudio.js")
        ) {
          res.setHeader("Cache-Control", "no-cache");
        }
      }
    },
  })
);

app.get("/franqueado", (_req, res) => {
  res.redirect(302, "/");
});

const PUBLIC_FILES = {
  "/robots.txt": "robots.txt",
  "/sitemap.xml": "sitemap.xml",
  "/termos": "termos.html",
  "/termos.html": "termos.html",
  "/privacidade": "privacidade.html",
  "/privacidade.html": "privacidade.html",
};

function sendPublicFile(res, filename) {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.sendFile(filename, { root: rootDir });
}

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Variável ${name} não configurada no .env`);
  return value;
}

function oneLine(value, max) {
  return String(value || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[<>"]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function plainText(value, max) {
  return String(value || "")
    .replace(/\u0000/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim()
    .slice(0, max);
}

const contactHits = new Map();
const CONTACT_WINDOW_MS = 10 * 60 * 1000;
const CONTACT_MAX = 5;

function rateLimitContact(req, res, next) {
  const now = Date.now();
  const key = req.ip || "local";
  let hits = contactHits.get(key) || [];
  hits = hits.filter((time) => now - time < CONTACT_WINDOW_MS);
  if (hits.length >= CONTACT_MAX) {
    contactHits.set(key, hits);
    return res.status(429).json({
      error: "Muitas mensagens. Tente novamente mais tarde.",
    });
  }
  hits.push(now);
  contactHits.set(key, hits);
  if (contactHits.size > 2000) {
    for (const [id, times] of contactHits) {
      if (!times.some((time) => now - time < CONTACT_WINDOW_MS)) {
        contactHits.delete(id);
      }
    }
  }
  next();
}

function createTransport() {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure =
    process.env.SMTP_SECURE === "true" || String(port) === "465";

  return nodemailer.createTransport({
    host: requiredEnv("SMTP_HOST"),
    port,
    secure,
    auth: {
      user: requiredEnv("SMTP_USER"),
      pass: requiredEnv("SMTP_PASS"),
    },
  });
}

app.post("/api/contact", rateLimitContact, async (req, res) => {
  const body = req.body || {};
  const name = oneLine(body.name, 120);
  const email = oneLine(body.email, 160);
  const phone = oneLine(body.phone, 40);
  const city = oneLine(body.city, 80);
  const message = plainText(body.message, 4000);

  if (!name || !email || !phone) {
    return res.status(400).json({
      error: "Preencha nome, e-mail e telefone.",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: "E-mail inválido." });
  }

  try {
    const transporter = createTransport();
    const to = oneLine(process.env.SMTP_TO || process.env.SMTP_USER, 160);
    const from =
      process.env.SMTP_FROM ||
      `"Site Grupo Alvim" <${process.env.SMTP_USER}>`;

    const lines = [
      "Nova mensagem do site institucional",
      "",
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone: ${phone}`,
      `Cidade: ${city || "—"}`,
      "",
      "Mensagem:",
      message || "—",
    ];

    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: `[Grupo Alvim] Novo contato — ${name}`,
      text: lines.join("\n"),
    });

    res.json({ ok: true });
  } catch (err) {
    console.error("Erro ao enviar e-mail.");
    res.status(500).json({
      error: "Não foi possível enviar a mensagem. Tente novamente mais tarde.",
    });
  }
});

app.get("/", (_req, res) => {
  sendPublicFile(res, "index.html");
});

Object.entries(PUBLIC_FILES).forEach(([route, filename]) => {
  app.get(route, (_req, res) => {
    sendPublicFile(res, filename);
  });
});

[
  "/sobre",
  "/holding",
  "/infraestrutura",
  "/operacoes",
  "/tecnologia",
  "/meridian",
  "/tyron",
  "/historia",
  "/contato",
  "/lojas",
].forEach((route) => {
  app.get(route, (_req, res) => {
    sendPublicFile(res, "index.html");
  });
});

app.listen(PORT, () => {
  console.log(`Servidor em http://localhost:${PORT}`);
});
