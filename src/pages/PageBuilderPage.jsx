import { useState, useRef } from "react";
import { claudeChat, extractHtml } from "../lib/claude";

/* ─────────────────────────────────────────────────────────────
   Generador de páginas con Claude
   Describe parámetros + criterios de diseño y Claude produce un
   documento HTML completo, autónomo y optimizado para SEO por
   cada tema/keyword que indiques.
   ───────────────────────────────────────────────────────────── */

const STYLES = [
  { value: "moderno", label: "Moderno / SaaS" },
  { value: "minimalista", label: "Minimalista" },
  { value: "corporativo", label: "Corporativo" },
  { value: "audaz", label: "Audaz / colorido" },
  { value: "elegante", label: "Elegante / lujo" },
];

const PAGE_TYPES = [
  { value: "landing", label: "Landing de conversión" },
  { value: "servicio-local", label: "Servicio local (SEO)" },
  { value: "producto", label: "Producto" },
  { value: "articulo", label: "Artículo / blog" },
];

const LANGS = [
  { value: "es", label: "Español" },
  { value: "en", label: "Inglés" },
  { value: "pt", label: "Portugués" },
  { value: "fr", label: "Francés" },
];

const MODELS = [
  "claude-opus-4-8",
  "claude-sonnet-4-6",
  "claude-haiku-4-5",
];

const DEFAULTS = {
  siteName: "Mi Empresa",
  domain: "https://midominio.com",
  pageType: "servicio-local",
  description:
    "Servicio de traducciones certificadas con entrega el mismo día, traductores acreditados y aceptación garantizada por USCIS.",
  topics: "Traducción de actas de nacimiento\nTraducción de documentos académicos\nTraducción de documentos legales",
  style: "moderno",
  accent: "#0E7A6A", // primario
  secondary: "#0B5A4E", // secundario
  bg: "#FFFFFF", // fondo
  text: "#0F172A", // texto
  tone: "Profesional, confiable y cercano",
  lang: "es",
  cta: "Cotizar ahora",
  model: "claude-opus-4-8",
};

function buildSystemPrompt() {
  return [
    "Eres un experto en diseño web y SEO. Generas páginas web COMPLETAS y autónomas.",
    "Reglas de salida ESTRICTAS:",
    "1. Responde ÚNICAMENTE con un documento HTML5 completo (desde <!DOCTYPE html> hasta </html>).",
    "2. NADA de explicaciones, markdown ni bloques de código. Solo el HTML crudo.",
    "3. Todo el CSS va en una sola etiqueta <style> dentro del <head>. Sin dependencias externas salvo Google Fonts opcional.",
    "4. Diseño responsive (móvil primero), accesible y con jerarquía visual clara.",
    "5. Incluye <title>, <meta name=description>, Open Graph, <link rel=canonical> y JSON-LD schema.org acorde al tipo de página.",
    "6. Estructura semántica: header, hero, secciones de valor, prueba social, FAQ, CTA y footer.",
    "7. Aplica el esquema de colores indicado como variables CSS en :root (primario, secundario, fondo, texto) y úsalo de forma coherente en todo el diseño; asegura buen contraste y accesibilidad (WCAG AA).",
    "8. Texto real, útil y específico al tema (sin lorem ipsum, sin placeholders).",
  ].join("\n");
}

function buildUserPrompt(form, topic) {
  return [
    `Crea una página de tipo "${form.pageType}" para el sitio "${form.siteName}" (${form.domain}).`,
    `Tema/keyword principal de ESTA página: "${topic}".`,
    "",
    `Descripción del negocio: ${form.description}`,
    "",
    "Criterios de diseño:",
    `- Estilo visual: ${form.style}`,
    "Esquema de colores (defínelo como variables CSS en :root y úsalo de forma coherente en todo el diseño — fondos, texto, botones, enlaces, bordes y acentos):",
    `- Color primario: ${form.accent}`,
    `- Color secundario: ${form.secondary}`,
    `- Color de fondo: ${form.bg}`,
    `- Color de texto: ${form.text}`,
    `- Tono de comunicación: ${form.tone}`,
    `- Idioma del contenido: ${form.lang}`,
    `- Texto del botón principal (CTA): ${form.cta}`,
    "",
    "Genera la página completa siguiendo todas las reglas del sistema.",
  ].join("\n");
}

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "pagina";
}

function downloadText(name, text) {
  const blob = new Blob([text], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

export default function PageBuilderPage() {
  const [form, setForm] = useState(DEFAULTS);
  const [pages, setPages] = useState([]); // { topic, slug, status, html, error }
  const [running, setRunning] = useState(false);
  const abortRef = useRef(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function handleGenerate(e) {
    e.preventDefault();
    const topics = form.topics
      .split(/\r?\n/)
      .map((t) => t.trim())
      .filter(Boolean);
    const list = topics.length ? topics : [form.description.slice(0, 60)];

    setPages(list.map((topic) => ({ topic, slug: slugify(topic), status: "pending" })));
    setRunning(true);
    abortRef.current = new AbortController();

    const system = buildSystemPrompt();

    for (let i = 0; i < list.length; i++) {
      const topic = list[i];
      setPages((p) => p.map((x, idx) => (idx === i ? { ...x, status: "loading" } : x)));
      try {
        const raw = await claudeChat({
          system,
          user: buildUserPrompt(form, topic),
          model: form.model,
          signal: abortRef.current.signal,
          maxTokens: 16000,
        });
        const html = extractHtml(raw);
        setPages((p) => p.map((x, idx) => (idx === i ? { ...x, status: "done", html } : x)));
      } catch (err) {
        if (abortRef.current?.signal.aborted || err.name === "AbortError") {
          setPages((p) => p.map((x, idx) => (idx === i ? { ...x, status: "cancelled" } : x)));
          break;
        }
        setPages((p) =>
          p.map((x, idx) => (idx === i ? { ...x, status: "error", error: err.message } : x))
        );
      }
    }
    setRunning(false);
  }

  function cancel() {
    abortRef.current?.abort();
    setRunning(false);
  }

  function openPreview(page) {
    const blob = new Blob([page.html], { type: "text/html;charset=utf-8" });
    window.open(URL.createObjectURL(blob), "_blank");
  }

  const doneCount = pages.filter((p) => p.status === "done").length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-teal-600" />
            Generador con Claude
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Fábrica de páginas con IA</h1>
          <p className="mt-1 max-w-2xl text-slate-600">
            Define los parámetros y criterios de diseño. Claude genera un documento HTML completo
            por cada tema de la lista, listo para previsualizar y descargar.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
          {/* ── Formulario ── */}
          <form
            onSubmit={handleGenerate}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <Field label="Nombre del sitio">
              <input className={inputCls} value={form.siteName} onChange={set("siteName")} />
            </Field>
            <Field label="Dominio">
              <input className={inputCls} value={form.domain} onChange={set("domain")} />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Tipo de página">
                <select className={inputCls} value={form.pageType} onChange={set("pageType")}>
                  {PAGE_TYPES.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Idioma">
                <select className={inputCls} value={form.lang} onChange={set("lang")}>
                  {LANGS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Descripción del negocio">
              <textarea rows={3} className={inputCls} value={form.description} onChange={set("description")} />
            </Field>

            <Field label="Temas / keywords (uno por línea = una página)">
              <textarea rows={4} className={`${inputCls} font-mono text-sm`} value={form.topics} onChange={set("topics")} />
            </Field>

            <Field label="Estilo visual">
              <select className={inputCls} value={form.style} onChange={set("style")}>
                {STYLES.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </Field>

            <div>
              <span className="mb-1 block text-sm font-semibold text-slate-700">Esquema de colores</span>
              <div className="grid grid-cols-2 gap-3">
                <ColorInput label="Primario" value={form.accent} onChange={set("accent")} />
                <ColorInput label="Secundario" value={form.secondary} onChange={set("secondary")} />
                <ColorInput label="Fondo" value={form.bg} onChange={set("bg")} />
                <ColorInput label="Texto" value={form.text} onChange={set("text")} />
              </div>
            </div>

            <Field label="Tono de comunicación">
              <input className={inputCls} value={form.tone} onChange={set("tone")} />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Texto del CTA">
                <input className={inputCls} value={form.cta} onChange={set("cta")} />
              </Field>
              <Field label="Modelo">
                <select className={inputCls} value={form.model} onChange={set("model")}>
                  {MODELS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="flex gap-2 pt-1">
              {!running ? (
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-teal-600 px-4 py-2.5 font-semibold text-white hover:bg-teal-700"
                >
                  ⚡ Generar con Claude
                </button>
              ) : (
                <button
                  type="button"
                  onClick={cancel}
                  className="flex-1 rounded-lg bg-rose-600 px-4 py-2.5 font-semibold text-white hover:bg-rose-700"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          {/* ── Resultados ── */}
          <div className="space-y-4">
            {pages.length === 0 ? (
              <div className="flex h-full min-h-[300px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
                Las páginas generadas aparecerán aquí.
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>
                    {doneCount}/{pages.length} páginas generadas
                  </span>
                </div>
                {pages.map((page, i) => (
                  <PageCard
                    key={i}
                    page={page}
                    onPreview={() => openPreview(page)}
                    onDownload={() => downloadText(`${page.slug}.html`, page.html)}
                  />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function ColorInput({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-600">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          className="h-9 w-10 shrink-0 rounded border border-slate-300"
          value={value}
          onChange={onChange}
        />
        <input className={`${inputCls} font-mono`} value={value} onChange={onChange} />
      </div>
    </label>
  );
}

const STATUS_BADGE = {
  pending: ["En cola", "bg-slate-100 text-slate-600"],
  loading: ["Generando…", "bg-amber-100 text-amber-700"],
  done: ["Lista", "bg-emerald-100 text-emerald-700"],
  error: ["Error", "bg-rose-100 text-rose-700"],
  cancelled: ["Cancelada", "bg-slate-100 text-slate-500"],
};

function PageCard({ page, onPreview, onDownload }) {
  const [label, cls] = STATUS_BADGE[page.status] || STATUS_BADGE.pending;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div className="min-w-0">
          <div className="truncate font-semibold">{page.topic}</div>
          <div className="truncate font-mono text-xs text-slate-500">{page.slug}.html</div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${cls}`}>{label}</span>
          {page.status === "done" && (
            <>
              <button onClick={onPreview} className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50">
                Abrir
              </button>
              <button onClick={onDownload} className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50">
                Descargar
              </button>
            </>
          )}
        </div>
      </div>

      {page.status === "done" && (
        <iframe
          title={page.slug}
          srcDoc={page.html}
          sandbox="allow-scripts allow-same-origin"
          className="h-[420px] w-full border-0 bg-white"
        />
      )}
      {page.status === "loading" && (
        <div className="flex h-32 items-center justify-center text-sm text-slate-500">
          Claude está escribiendo la página…
        </div>
      )}
      {page.status === "error" && (
        <div className="px-4 py-3 text-sm text-rose-600">{page.error}</div>
      )}
    </div>
  );
}
