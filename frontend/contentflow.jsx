import { useState, useEffect } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const FONT = "'Syne', sans-serif";
const FONT_BODY = "'DM Sans', sans-serif";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080b12;
    --surface: #0f1420;
    --surface2: #161d2e;
    --border: #1e2a40;
    --accent: #e8ff47;
    --accent2: #ff4f7b;
    --accent3: #4fc3f7;
    --text: #e8eaf0;
    --muted: #5a6882;
    --green: #00e5a0;
    --orange: #ff9547;
    --red: #ff4f4f;
  }

  body { background: var(--bg); color: var(--text); font-family: ${FONT_BODY}; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .app { display: flex; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: 220px; min-height: 100vh; background: var(--surface);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    padding: 24px 0; position: fixed; left: 0; top: 0; bottom: 0; z-index: 100;
  }
  .logo { padding: 0 20px 28px; border-bottom: 1px solid var(--border); }
  .logo-text { font-family: ${FONT}; font-weight: 800; font-size: 20px; color: var(--accent); letter-spacing: -0.5px; }
  .logo-sub { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 2px; margin-top: 2px; }
  .nav { padding: 20px 12px; flex: 1; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px;
    cursor: pointer; font-size: 13px; font-weight: 500; color: var(--muted); margin-bottom: 2px;
    transition: all 0.15s;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active { background: rgba(232,255,71,0.1); color: var(--accent); }
  .nav-icon { font-size: 16px; }
  .nav-section { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: 2px; padding: 16px 12px 8px; }
  .sidebar-footer { padding: 20px; border-top: 1px solid var(--border); }
  .user-badge { display: flex; align-items: center; gap: 10px; }
  .user-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--accent2); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: white; }
  .user-info { flex: 1; }
  .user-name { font-size: 13px; font-weight: 600; }
  .user-plan { font-size: 10px; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; }

  /* MAIN */
  .main { margin-left: 220px; flex: 1; padding: 32px; min-height: 100vh; }

  /* PAGE HEADER */
  .page-header { margin-bottom: 32px; }
  .page-title { font-family: ${FONT}; font-size: 28px; font-weight: 800; color: var(--text); margin-bottom: 6px; }
  .page-sub { color: var(--muted); font-size: 14px; }

  /* CARDS */
  .card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
    padding: 20px; margin-bottom: 16px;
  }
  .card-title { font-family: ${FONT}; font-size: 14px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }

  /* GRID */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }

  /* CATEGORY CARD */
  .cat-card {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 10px;
    padding: 16px; cursor: pointer; transition: all 0.2s; text-align: center;
  }
  .cat-card:hover { border-color: var(--accent); transform: translateY(-2px); }
  .cat-card.selected { border-color: var(--accent); background: rgba(232,255,71,0.05); }
  .cat-emoji { font-size: 28px; display: block; margin-bottom: 8px; }
  .cat-name { font-size: 12px; font-weight: 600; color: var(--text); }

  /* TAGS / BADGES */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 8px; border-radius: 100px; font-size: 11px; font-weight: 600;
  }
  .badge-green { background: rgba(0,229,160,0.15); color: var(--green); }
  .badge-orange { background: rgba(255,149,71,0.15); color: var(--orange); }
  .badge-red { background: rgba(255,79,79,0.15); color: var(--red); }
  .badge-blue { background: rgba(79,195,247,0.15); color: var(--accent3); }
  .badge-yellow { background: rgba(232,255,71,0.15); color: var(--accent); }

  /* BUTTONS */
  .btn {
    display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px;
    border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer;
    border: none; transition: all 0.15s; font-family: ${FONT_BODY};
  }
  .btn-primary { background: var(--accent); color: #080b12; }
  .btn-primary:hover { background: #d4eb3a; }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-ghost { background: transparent; color: var(--text); border: 1px solid var(--border); }
  .btn-ghost:hover { border-color: var(--muted); }
  .btn-danger { background: rgba(255,79,79,0.15); color: var(--red); border: 1px solid rgba(255,79,79,0.3); }
  .btn-sm { padding: 6px 12px; font-size: 12px; }

  /* TREND CARD */
  .trend-card {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 10px;
    padding: 16px; cursor: pointer; transition: all 0.2s;
  }
  .trend-card:hover { border-color: var(--accent3); }
  .trend-card.selected { border-color: var(--accent); background: rgba(232,255,71,0.03); }
  .trend-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 10px; }
  .trend-name { font-family: ${FONT}; font-size: 15px; font-weight: 700; color: var(--text); flex: 1; margin-right: 12px; }
  .trend-badges { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 8px; }
  .trend-why { font-size: 12px; color: var(--muted); line-height: 1.5; }

  /* IDEA CARD */
  .idea-card {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 10px;
    padding: 18px; cursor: pointer; transition: all 0.2s;
  }
  .idea-card:hover { border-color: var(--accent2); }
  .idea-card.selected { border-color: var(--accent); background: rgba(232,255,71,0.03); }
  .idea-title { font-family: ${FONT}; font-size: 15px; font-weight: 700; margin-bottom: 6px; }
  .idea-alt { font-size: 12px; color: var(--accent2); margin-bottom: 10px; }
  .idea-meta { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
  .idea-why { font-size: 12px; color: var(--muted); line-height: 1.5; }
  .idea-hook { background: rgba(232,255,71,0.05); border-left: 2px solid var(--accent); padding: 8px 12px; border-radius: 0 6px 6px 0; font-size: 12px; color: var(--text); margin-top: 10px; }

  /* SCRIPT */
  .script-section { margin-bottom: 24px; }
  .script-section-title {
    font-family: ${FONT}; font-size: 12px; font-weight: 700; color: var(--accent);
    text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px;
    display: flex; align-items: center; gap: 8px;
  }
  .script-section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }
  .script-text {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 8px;
    padding: 16px; font-size: 14px; line-height: 1.8; color: var(--text);
    white-space: pre-wrap; font-family: ${FONT_BODY};
  }

  /* THUMBNAIL */
  .thumb-prompt {
    background: linear-gradient(135deg, rgba(255,79,123,0.08), rgba(232,255,71,0.05));
    border: 1px solid var(--border); border-radius: 10px; padding: 20px;
    font-size: 13px; line-height: 1.8; color: var(--text); margin-bottom: 16px;
    white-space: pre-wrap;
  }
  .thumb-variants { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .thumb-variant {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 8px;
    padding: 12px; font-family: ${FONT}; font-size: 16px; font-weight: 800;
    color: var(--accent); text-align: center; cursor: pointer; transition: all 0.2s;
  }
  .thumb-variant:hover { border-color: var(--accent); }

  /* LOADING */
  .loading {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 60px 20px; gap: 16px;
  }
  .spinner {
    width: 36px; height: 36px; border: 3px solid var(--border);
    border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text { color: var(--muted); font-size: 14px; }

  /* STEPPER */
  .stepper { display: flex; gap: 0; margin-bottom: 32px; }
  .step {
    flex: 1; display: flex; align-items: center; gap: 10px; padding: 12px 16px;
    background: var(--surface); border: 1px solid var(--border); cursor: pointer;
    transition: all 0.2s; position: relative;
  }
  .step:first-child { border-radius: 8px 0 0 8px; }
  .step:last-child { border-radius: 0 8px 8px 0; }
  .step + .step { border-left: none; }
  .step.active { background: rgba(232,255,71,0.08); border-color: var(--accent); z-index: 1; }
  .step.done { background: rgba(0,229,160,0.05); }
  .step-num {
    width: 24px; height: 24px; border-radius: 50%; background: var(--border);
    display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700;
    flex-shrink: 0;
  }
  .step.active .step-num { background: var(--accent); color: #080b12; }
  .step.done .step-num { background: var(--green); color: #080b12; }
  .step-label { font-size: 12px; font-weight: 600; color: var(--muted); }
  .step.active .step-label { color: var(--text); }

  /* HISTORY */
  .hist-card {
    background: var(--surface2); border: 1px solid var(--border); border-radius: 10px;
    padding: 16px; display: flex; align-items: center; gap: 16px;
  }
  .hist-icon { font-size: 24px; }
  .hist-info { flex: 1; }
  .hist-title { font-family: ${FONT}; font-weight: 700; font-size: 14px; margin-bottom: 4px; }
  .hist-meta { font-size: 12px; color: var(--muted); }
  .status-badge {
    padding: 4px 10px; border-radius: 100px; font-size: 10px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 1px;
  }

  /* EMPTY */
  .empty { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-icon { font-size: 48px; margin-bottom: 12px; }
  .empty-text { font-size: 14px; }

  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 24px 0; }

  /* COPY BTN */
  .copy-btn {
    display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px;
    background: rgba(232,255,71,0.1); border: 1px solid rgba(232,255,71,0.3);
    border-radius: 6px; font-size: 11px; font-weight: 600; color: var(--accent);
    cursor: pointer; transition: all 0.15s;
  }
  .copy-btn:hover { background: rgba(232,255,71,0.2); }

  /* SEARCH BAR */
  .search-row { display: flex; gap: 12px; margin-bottom: 24px; align-items: center; }
  .search-input {
    flex: 1; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px;
    padding: 10px 16px; font-size: 14px; color: var(--text); font-family: ${FONT_BODY};
    outline: none; transition: border-color 0.15s;
  }
  .search-input:focus { border-color: var(--accent); }
  .search-input::placeholder { color: var(--muted); }

  /* TABS */
  .tabs { display: flex; gap: 4px; margin-bottom: 20px; background: var(--surface2); padding: 4px; border-radius: 8px; width: fit-content; }
  .tab { padding: 6px 16px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; color: var(--muted); transition: all 0.15s; }
  .tab.active { background: var(--accent); color: #080b12; }

  /* STAT */
  .stat-card { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 16px; }
  .stat-val { font-family: ${FONT}; font-size: 28px; font-weight: 800; color: var(--text); }
  .stat-label { font-size: 12px; color: var(--muted); margin-top: 4px; }
  .stat-change { font-size: 11px; color: var(--green); margin-top: 6px; }

  /* SECTIONS */
  .section-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .section-title { font-family: ${FONT}; font-size: 16px; font-weight: 700; }

  /* TAG PILL */
  .tag-pill { display: inline-block; background: var(--surface2); border: 1px solid var(--border); border-radius: 100px; padding: 2px 10px; font-size: 11px; color: var(--muted); margin: 2px; }
`;

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "gaming", name: "Gaming", emoji: "🎮" },
  { id: "tecnologia", name: "Tecnología", emoji: "💻" },
  { id: "f1", name: "Fórmula 1", emoji: "🏎️" },
  { id: "entretenimiento", name: "Entretenimiento", emoji: "🎬" },
  { id: "cine", name: "Cine & Series", emoji: "🎥" },
  { id: "influencers", name: "Influencers", emoji: "⭐" },
  { id: "deportes", name: "Deportes", emoji: "⚽" },
  { id: "ia", name: "IA & Tech", emoji: "🤖" },
  { id: "negocios", name: "Negocios", emoji: "💼" },
  { id: "cultura_pop", name: "Cultura Pop", emoji: "🎵" },
];

const NAV = [
  { id: "dashboard", icon: "⚡", label: "Dashboard" },
  { id: "trends", icon: "🔥", label: "Tendencias" },
  { id: "create", icon: "✨", label: "Crear Contenido" },
  { id: "history", icon: "📁", label: "Mis Proyectos" },
];

// ─── CLAUDE API ───────────────────────────────────────────────────────────────
async function callClaude(systemPrompt, userPrompt) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  const data = await response.json();
  return data.content?.[0]?.text || "";
}

async function callClaudeWithSearch(systemPrompt, userPrompt) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  const data = await response.json();
  const texts = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n");
  return texts;
}

function parseJSON(text) {
  try {
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch {
    return null;
  }
}

// ─── PROMPTS ──────────────────────────────────────────────────────────────────
const TREND_SYSTEM = `Eres un analista experto en tendencias digitales y YouTube. 
Cuando te pidan tendencias, devuelve SOLO JSON válido, sin markdown, sin texto extra.
El JSON debe ser un array de objetos con esta estructura exacta:
{
  "nombre": string,
  "categoria": string,
  "razon": string,
  "audiencia": string,
  "viralidad": "Alta"|"Media"|"Baja",
  "competencia": "Alta"|"Media"|"Baja",
  "angulo": string,
  "tipo": "Video largo"|"Short"|"Ambos",
  "oportunidad": "Alta"|"Media"|"Baja"
}`;

const IDEAS_SYSTEM = `Eres un experto en YouTube y creación de contenido viral. 
Devuelve SOLO JSON válido, sin markdown, sin texto extra.
El JSON debe ser un array de 8 objetos con esta estructura exacta:
{
  "titulo": string,
  "titulo_alt": string,
  "ctr_estimado": "Alto"|"Medio"|"Bajo",
  "retencion_estimada": "Alta"|"Media"|"Baja",
  "por_que_funciona": string,
  "gancho_inicial": string,
  "emocion": string
}`;

const SCRIPT_SYSTEM = `Eres el mejor guionista de YouTube en español. 
Genera guiones de 10-15 minutos LISTOS PARA LEER en voz alta.
Estructura: Hook | Promesa | Desarrollo (3 actos) | Cierre | Pregunta final.
Incluye instrucciones de ritmo entre corchetes como [PAUSA DRAMÁTICA], [CAMBIO DE RITMO], [DATO IMPACTANTE].
Sé directo, entretenido, con loops abiertos cada 2 minutos. Responde con el guion directamente, sin JSON.`;

const THUMB_SYSTEM = `Eres un experto en miniaturas de YouTube de alto CTR.
Devuelve SOLO JSON válido, sin markdown, sin texto extra:
{
  "prompt": string (descripción detallada para generar la imagen),
  "composicion": string,
  "colores": string,
  "texto_miniatura": string (máx 3 palabras),
  "estilo": string,
  "dramatismo": string,
  "variantes_texto": [string, string, string, string, string]
}`;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Loading({ text = "Analizando con IA..." }) {
  return (
    <div className="loading">
      <div className="spinner" />
      <div className="loading-text">{text}</div>
    </div>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <span className="copy-btn" onClick={copy}>
      {copied ? "✅ Copiado" : "📋 Copiar"}
    </span>
  );
}

function OportBadge({ val }) {
  const cls = val === "Alta" ? "badge-green" : val === "Media" ? "badge-orange" : "badge-red";
  const icon = val === "Alta" ? "🚀" : val === "Media" ? "⚡" : "📉";
  return <span className={`badge ${cls}`}>{icon} {val}</span>;
}

function CompBadge({ val }) {
  const cls = val === "Baja" ? "badge-green" : val === "Media" ? "badge-orange" : "badge-red";
  return <span className={`badge ${cls}`}>🎯 Comp: {val}</span>;
}

function TipoBadge({ val }) {
  return <span className="badge badge-blue">📺 {val}</span>;
}

// ─── PAGES ────────────────────────────────────────────────────────────────────

function Dashboard({ setPage }) {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">¡Bienvenido a ContentFlow ⚡</div>
        <div className="page-sub">Tu copiloto de contenido para YouTube impulsado por IA</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 28 }}>
        {[
          { val: "2.4M", label: "Tendencias analizadas", change: "+12% esta semana" },
          { val: "847", label: "Videos generados", change: "+34 hoy" },
          { val: "91%", label: "Tasa de satisfacción", change: "Última encuesta" },
          { val: "10", label: "Categorías activas", change: "Siempre actualizado" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change">{s.change}</div>
          </div>
        ))}
      </div>

      <div className="section-row">
        <div className="section-title">Elige tu nicho y empieza 🎯</div>
        <button className="btn btn-primary" onClick={() => setPage("create")}>
          ✨ Crear contenido
        </button>
      </div>

      <div className="grid-4">
        {CATEGORIES.map(c => (
          <div key={c.id} className="cat-card" onClick={() => setPage("create")}>
            <span className="cat-emoji">{c.emoji}</span>
            <span className="cat-name">{c.name}</span>
          </div>
        ))}
      </div>

      <div className="divider" />

      <div className="section-row">
        <div className="section-title">Inicio rápido 🚀</div>
      </div>
      <div className="grid-3">
        {[
          { icon: "🔥", title: "Ver Tendencias", desc: "Descubre qué está viral ahora mismo en tu nicho", page: "trends" },
          { icon: "✨", title: "Crear Video", desc: "Genera guion, miniatura y más en minutos", page: "create" },
          { icon: "📁", title: "Mis Proyectos", desc: "Revisa y retoma proyectos guardados", page: "history" },
        ].map(c => (
          <div key={c.title} className="card" style={{ cursor: "pointer" }} onClick={() => setPage(c.page)}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{c.icon}</div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{c.title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrendsPage() {
  const [selectedCat, setSelectedCat] = useState("gaming");
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(false);
  const [customQuery, setCustomQuery] = useState("");

  const fetchTrends = async () => {
    setLoading(true);
    setTrends([]);
    const catName = CATEGORIES.find(c => c.id === selectedCat)?.name || selectedCat;
    const extra = customQuery ? ` Enfócate especialmente en: ${customQuery}.` : "";
    try {
      const raw = await callClaudeWithSearch(
        TREND_SYSTEM,
        `Busca las 6 tendencias más relevantes y recientes en la categoría "${catName}" para creadores de YouTube en español.${extra} Incluye temas de los últimos 7 días. Devuelve SOLO el JSON array.`
      );
      const parsed = parseJSON(raw);
      if (parsed && Array.isArray(parsed)) setTrends(parsed);
      else {
        // Fallback: mostrar datos simulados con disclaimer
        setTrends([{
          nombre: "Error al parsear respuesta de IA",
          categoria: catName,
          razon: raw.substring(0, 120),
          audiencia: "-",
          viralidad: "Media",
          competencia: "Media",
          angulo: "-",
          tipo: "Ambos",
          oportunidad: "Media"
        }]);
      }
    } catch {
      setTrends([]);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Tendencias en tiempo real 🔥</div>
        <div className="page-sub">Temas virales detectados con IA + búsqueda web</div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-title">Filtrar por categoría</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`btn btn-sm ${selectedCat === c.id ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setSelectedCat(c.id)}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
        <div className="search-row">
          <input
            className="search-input"
            placeholder="Añade contexto específico (ej: 'competencias de verano', 'lanzamientos recientes')..."
            value={customQuery}
            onChange={e => setCustomQuery(e.target.value)}
          />
          <button className="btn btn-primary" onClick={fetchTrends} disabled={loading}>
            {loading ? "⏳ Analizando..." : "🔍 Buscar tendencias"}
          </button>
        </div>
      </div>

      {loading && <Loading text="Buscando tendencias en la web con IA..." />}

      {!loading && trends.length === 0 && (
        <div className="empty">
          <div className="empty-icon">🔍</div>
          <div className="empty-text">Selecciona una categoría y pulsa "Buscar tendencias"</div>
        </div>
      )}

      {trends.length > 0 && (
        <div className="grid-2">
          {trends.map((t, i) => (
            <div key={i} className="trend-card">
              <div className="trend-top">
                <div className="trend-name">{t.nombre}</div>
                <OportBadge val={t.oportunidad} />
              </div>
              <div className="trend-badges">
                <CompBadge val={t.competencia} />
                <span className="badge badge-blue">🔥 {t.viralidad}</span>
                <TipoBadge val={t.tipo} />
              </div>
              <div className="trend-why" style={{ marginBottom: 8 }}>
                <strong style={{ color: "var(--text)" }}>¿Por qué está viral?</strong><br />
                {t.razon}
              </div>
              <div className="trend-why" style={{ marginBottom: 8 }}>
                <strong style={{ color: "var(--text)" }}>Audiencia:</strong> {t.audiencia}
              </div>
              <div className="trend-why">
                <strong style={{ color: "var(--accent2)" }}>Ángulo sugerido:</strong> {t.angulo}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CreatePage({ history, setHistory }) {
  const [step, setStep] = useState(0); // 0: nicho, 1: ideas, 2: guion, 3: miniatura
  const [selectedCat, setSelectedCat] = useState(null);
  const [customTopic, setCustomTopic] = useState("");
  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [script, setScript] = useState("");
  const [thumbData, setThumbData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [editTips, setEditTips] = useState("");
  const [tags, setTags] = useState([]);
  const [shorts, setShorts] = useState([]);

  const generateIdeas = async () => {
    if (!selectedCat) return;
    setLoading(true); setLoadingMsg("Generando ideas de video...");
    const catName = CATEGORIES.find(c => c.id === selectedCat)?.name;
    const extra = customTopic ? `Tema específico: ${customTopic}.` : "";
    const raw = await callClaude(IDEAS_SYSTEM,
      `Genera 8 ideas de video para YouTube en la categoría "${catName}". ${extra} Deben ser ideas frescas, con alto CTR y potencial viral para audiencia hispanohablante. Devuelve SOLO el JSON array.`
    );
    const parsed = parseJSON(raw);
    if (parsed) setIdeas(parsed);
    setLoading(false);
    setStep(1);
  };

  const generateScript = async () => {
    if (!selectedIdea) return;
    setLoading(true); setLoadingMsg("Generando guion completo (10-15 min)...");
    const raw = await callClaude(SCRIPT_SYSTEM,
      `Genera un guion completo para YouTube sobre: "${selectedIdea.titulo}". 
Gancho sugerido: "${selectedIdea.gancho_inicial}".
Emoción principal: ${selectedIdea.emocion}.
El guion debe durar entre 10-15 minutos al leerlo en voz alta.
Incluye: hook de impacto, promesa, 3 actos, open loops cada 2 min, momentos de tensión, datos, cierre fuerte y pregunta final para comentarios.`
    );
    setScript(raw);

    // también generar tags y sugerencias de shorts
    const tagsRaw = await callClaude(
      "Devuelve SOLO un JSON array de strings con 15 tags/keywords SEO para YouTube. Sin markdown.",
      `Tags para video de YouTube: "${selectedIdea.titulo}" en categoría ${selectedIdea.emocion}`
    );
    const tagsParsed = parseJSON(tagsRaw);
    if (tagsParsed) setTags(tagsParsed);

    const shortsRaw = await callClaude(
      "Devuelve SOLO un JSON array de 5 strings con ideas de clips cortos/Reels/TikToks derivados. Sin markdown.",
      `Ideas de clips cortos derivados del video: "${selectedIdea.titulo}"`
    );
    const shortsParsed = parseJSON(shortsRaw);
    if (shortsParsed) setShorts(shortsParsed);

    setLoading(false);
    setStep(2);
  };

  const generateThumb = async () => {
    setLoading(true); setLoadingMsg("Diseñando prompt de miniatura...");
    const raw = await callClaude(THUMB_SYSTEM,
      `Genera prompt de miniatura de alto CTR para: "${selectedIdea.titulo}". Emoción: ${selectedIdea.emocion}. Devuelve SOLO el JSON.`
    );
    const parsed = parseJSON(raw);
    setThumbData(parsed);

    // edición tips
    const editRaw = await callClaude(
      "Eres editor de video experto. Da instrucciones específicas de edición. Responde con texto directo, sin JSON.",
      `Da 8 instrucciones específicas de edición para el video "${selectedIdea.titulo}". Incluye: cuándo usar zoom, música tensa, silencio, texto grande, memes, clips de apoyo, cambios de ritmo. Formato: lista numerada.`
    );
    setEditTips(editRaw);

    // guardar en historial
    const project = {
      id: Date.now(),
      nicho: CATEGORIES.find(c => c.id === selectedCat)?.name,
      tema: selectedIdea.titulo,
      titulo: selectedIdea.titulo,
      gancho: selectedIdea.gancho_inicial,
      guion: script,
      fecha: new Date().toLocaleDateString("es-ES"),
      estado: "guion generado",
      emoji: CATEGORIES.find(c => c.id === selectedCat)?.emoji,
    };
    setHistory(prev => [project, ...prev]);

    setLoading(false);
    setStep(3);
  };

  const reset = () => {
    setStep(0); setSelectedCat(null); setCustomTopic(""); setIdeas([]);
    setSelectedIdea(null); setScript(""); setThumbData(null); setEditTips(""); setTags([]); setShorts([]);
  };

  const STEPS = [
    { num: 1, label: "Elige nicho" },
    { num: 2, label: "Selecciona idea" },
    { num: 3, label: "Guion" },
    { num: 4, label: "Miniatura & Edición" },
  ];

  return (
    <div>
      <div className="page-header">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div className="page-title">Crear contenido ✨</div>
            <div className="page-sub">De tendencia a video completo en minutos</div>
          </div>
          {step > 0 && <button className="btn btn-ghost" onClick={reset}>↩ Empezar de nuevo</button>}
        </div>
      </div>

      {/* STEPPER */}
      <div className="stepper">
        {STEPS.map((s, i) => (
          <div key={s.num} className={`step ${i === step ? "active" : i < step ? "done" : ""}`}>
            <div className="step-num">{i < step ? "✓" : s.num}</div>
            <div className="step-label">{s.label}</div>
          </div>
        ))}
      </div>

      {loading && <Loading text={loadingMsg} />}

      {/* STEP 0: NICHO */}
      {!loading && step === 0 && (
        <div>
          <div className="card-title">Selecciona una categoría</div>
          <div className="grid-4" style={{ marginBottom: 24 }}>
            {CATEGORIES.map(c => (
              <div
                key={c.id}
                className={`cat-card ${selectedCat === c.id ? "selected" : ""}`}
                onClick={() => setSelectedCat(c.id)}
              >
                <span className="cat-emoji">{c.emoji}</span>
                <span className="cat-name">{c.name}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title">Tema específico (opcional)</div>
            <div className="search-row">
              <input
                className="search-input"
                placeholder="Ej: 'lanzamiento de GTA VI', 'Carlos Sainz en McLaren', 'GPT-5'..."
                value={customTopic}
                onChange={e => setCustomTopic(e.target.value)}
              />
              <button
                className="btn btn-primary"
                disabled={!selectedCat}
                onClick={generateIdeas}
              >
                🎯 Generar ideas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 1: IDEAS */}
      {!loading && step === 1 && (
        <div>
          <div className="section-row">
            <div className="section-title">Ideas de video generadas 💡</div>
            <button className="btn btn-ghost btn-sm" onClick={generateIdeas}>🔄 Regenerar</button>
          </div>
          <div style={{ marginBottom: 16, color: "var(--muted)", fontSize: 13 }}>
            Selecciona una idea para generar el guion completo
          </div>
          <div className="grid-2">
            {ideas.map((idea, i) => (
              <div
                key={i}
                className={`idea-card ${selectedIdea === idea ? "selected" : ""}`}
                onClick={() => setSelectedIdea(idea)}
              >
                <div className="idea-title">{idea.titulo}</div>
                <div className="idea-alt">🔥 Alt: {idea.titulo_alt}</div>
                <div className="idea-meta">
                  <span className="badge badge-green">CTR: {idea.ctr_estimado}</span>
                  <span className="badge badge-blue">Ret: {idea.retencion_estimada}</span>
                  <span className="badge badge-yellow">😤 {idea.emocion}</span>
                </div>
                <div className="idea-why">{idea.por_que_funciona}</div>
                <div className="idea-hook">🎣 <strong>Gancho:</strong> {idea.gancho_inicial}</div>
              </div>
            ))}
          </div>
          {selectedIdea && (
            <div style={{ marginTop: 20, textAlign: "right" }}>
              <button className="btn btn-primary" onClick={generateScript}>
                📝 Generar guion completo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* STEP 2: GUION */}
      {!loading && step === 2 && script && (
        <div>
          <div className="section-row">
            <div className="section-title">Guion completo 📝</div>
            <div style={{ display: "flex", gap: 8 }}>
              <CopyButton text={script} />
              <button className="btn btn-primary btn-sm" onClick={generateThumb}>
                🎨 Generar miniatura →
              </button>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 13 }}>Video:</strong>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{selectedIdea.titulo}</span>
            </div>
          </div>

          <div className="script-text" style={{ marginBottom: 24 }}>{script}</div>

          {tags.length > 0 && (
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-title">Tags & Keywords SEO</div>
              <div>{tags.map((t, i) => <span key={i} className="tag-pill">{t}</span>)}</div>
            </div>
          )}

          {shorts.length > 0 && (
            <div className="card">
              <div className="card-title">Ideas para Clips Cortos / Reels / TikTok</div>
              {shorts.map((s, i) => (
                <div key={i} style={{ padding: "8px 0", borderBottom: i < shorts.length - 1 ? "1px solid var(--border)" : "none", fontSize: 13, color: "var(--text)" }}>
                  <span style={{ color: "var(--accent)", marginRight: 8 }}>#{i + 1}</span>{s}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* STEP 3: MINIATURA + EDICIÓN */}
      {!loading && step === 3 && (
        <div>
          <div className="section-title" style={{ marginBottom: 20 }}>Miniatura & Edición 🎨</div>

          {thumbData && (
            <>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-title">Prompt para miniatura (Midjourney / DALL-E / Leonardo)</div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
                  <CopyButton text={thumbData.prompt} />
                </div>
                <div className="thumb-prompt">{thumbData.prompt}</div>
                <div className="grid-2" style={{ marginBottom: 16 }}>
                  <div><strong style={{ fontSize: 12, color: "var(--muted)" }}>Composición:</strong><br /><span style={{ fontSize: 13 }}>{thumbData.composicion}</span></div>
                  <div><strong style={{ fontSize: 12, color: "var(--muted)" }}>Colores dominantes:</strong><br /><span style={{ fontSize: 13 }}>{thumbData.colores}</span></div>
                  <div><strong style={{ fontSize: 12, color: "var(--muted)" }}>Estilo:</strong><br /><span style={{ fontSize: 13 }}>{thumbData.estilo}</span></div>
                  <div><strong style={{ fontSize: 12, color: "var(--muted)" }}>Dramatismo:</strong><br /><span style={{ fontSize: 13 }}>{thumbData.dramatismo}</span></div>
                </div>
                <div className="card-title">Variantes de texto para miniatura</div>
                <div className="thumb-variants">
                  {(thumbData.variantes_texto || []).map((v, i) => (
                    <div key={i} className="thumb-variant">{v}</div>
                  ))}
                </div>
              </div>
            </>
          )}

          {editTips && (
            <div className="card">
              <div className="card-title">Instrucciones de edición 🎬</div>
              <div className="script-text" style={{ fontSize: 13 }}>{editTips}</div>
            </div>
          )}

          <div style={{ marginTop: 24, textAlign: "center" }}>
            <button className="btn btn-primary" onClick={reset}>
              ✨ Crear nuevo video
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function HistoryPage({ history, setHistory }) {
  const STATUS_COLORS = {
    "idea": "badge-blue",
    "guion generado": "badge-yellow",
    "grabado": "badge-orange",
    "editado": "badge-green",
    "publicado": "badge-green",
  };

  const updateStatus = (id, status) => {
    setHistory(prev => prev.map(p => p.id === id ? { ...p, estado: status } : p));
  };

  const deleteProject = (id) => {
    setHistory(prev => prev.filter(p => p.id !== id));
  };

  if (history.length === 0) return (
    <div>
      <div className="page-header">
        <div className="page-title">Mis Proyectos 📁</div>
        <div className="page-sub">Historial de todos tus proyectos de contenido</div>
      </div>
      <div className="empty">
        <div className="empty-icon">📁</div>
        <div className="empty-text">Aún no tienes proyectos.<br />Crea tu primer video en la sección "Crear Contenido".</div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Mis Proyectos 📁</div>
        <div className="page-sub">{history.length} proyecto{history.length !== 1 ? "s" : ""} guardado{history.length !== 1 ? "s" : ""}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {history.map(p => (
          <div key={p.id} className="hist-card">
            <div className="hist-icon">{p.emoji || "📹"}</div>
            <div className="hist-info">
              <div className="hist-title">{p.titulo}</div>
              <div className="hist-meta">
                {p.nicho} · {p.fecha}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <select
                value={p.estado}
                onChange={e => updateStatus(p.id, e.target.value)}
                style={{
                  background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 6,
                  color: "var(--text)", padding: "4px 8px", fontSize: 12, fontFamily: FONT_BODY, cursor: "pointer"
                }}
              >
                {["idea", "guion generado", "grabado", "editado", "publicado"].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <span className={`badge ${STATUS_COLORS[p.estado] || "badge-blue"}`}>{p.estado}</span>
              <button className="btn btn-danger btn-sm" onClick={() => deleteProject(p.id)}>🗑</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [history, setHistory] = useState([]);

  const pages = { dashboard: Dashboard, trends: TrendsPage, create: CreatePage, history: HistoryPage };
  const PageComponent = pages[page] || Dashboard;

  return (
    <>
      <style>{CSS}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <div className="app">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="logo">
            <div className="logo-text">ContentFlow</div>
            <div className="logo-sub">YouTube AI Copilot</div>
          </div>
          <nav className="nav">
            {NAV.map(n => (
              <div
                key={n.id}
                className={`nav-item ${page === n.id ? "active" : ""}`}
                onClick={() => setPage(n.id)}
              >
                <span className="nav-icon">{n.icon}</span>
                {n.label}
                {n.id === "history" && history.length > 0 && (
                  <span className="badge badge-yellow" style={{ marginLeft: "auto", fontSize: 10 }}>{history.length}</span>
                )}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <div className="user-badge">
              <div className="user-avatar">CF</div>
              <div className="user-info">
                <div className="user-name">Creator</div>
                <div className="user-plan">Pro Plan</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          <PageComponent
            setPage={setPage}
            history={history}
            setHistory={setHistory}
          />
        </main>
      </div>
    </>
  );
}
