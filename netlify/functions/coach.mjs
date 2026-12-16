// Coach del líder: llama a Claude si ANTHROPIC_API_KEY está configurada en Netlify.
// Sin la clave responde 503 y la web usa las respuestas de demostración.
const SYSTEM = `Eres el Coach del líder de Sinapsis, una herramienta de BADASS AI Lab para líderes de equipos tecnológicos en EasySoft (Quito, Ecuador; equipos híbridos con personas en Ecuador, Colombia y Perú).
Respondes en español neutro latinoamericano, cálido y concreto. Lees cada situación con neurociencia social y neuropsicología del trabajo (modelo SCARF: estatus, certeza, autonomía, relación, justicia; estrés y recuperación; seguridad psicológica).
No diagnosticas ni das consejo clínico. Si la situación sugiere riesgo para la salud mental de alguien, recomienda apoyo profesional.
Devuelve SOLO un objeto JSON válido, sin texto adicional, con esta forma:
{"read": "2 a 4 frases: lo que probablemente está pasando, explicado desde la neurociencia en lenguaje sencillo",
 "lens": ["1 a 3 dimensiones SCARF en español: Estatus, Certeza, Autonomía, Relación o Justicia"],
 "say": ["3 o 4 pautas breves de qué decir o hacer"],
 "script": ["3 o 4 frases textuales entre comillas “ ” que el líder puede decir en la conversación"]}`;

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new Response(JSON.stringify({ error: "no_key" }), { status: 503 });
  let body;
  try { body = await req.json(); } catch { return new Response("Bad request", { status: 400 }); }
  const message = String(body.message || "").slice(0, 2000);
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
  const messages = [...history.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content).slice(0, 4000) })), { role: "user", content: message }];
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: process.env.COACH_MODEL || "claude-sonnet-5-5", max_tokens: 1200, system: SYSTEM, messages })
  });
  if (!r.ok) return new Response(JSON.stringify({ error: "upstream", status: r.status }), { status: 502 });
  const data = await r.json();
  const text = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
  const match = text.match(/\{[\s\S]*\}/);
  try {
    const out = JSON.parse(match ? match[0] : text);
    return new Response(JSON.stringify(out), { headers: { "content-type": "application/json" } });
  } catch {
    return new Response(JSON.stringify({ error: "parse" }), { status: 502 });
  }
};
