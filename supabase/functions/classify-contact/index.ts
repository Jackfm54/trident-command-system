/**
 * Servicio HTTP de clasificación de contactos: recibe { contact } y devuelve { result }. Usa Gemini 3 Flash Preview por Lovable AI Gateway, no Llama ni YOLO reales. La clave privada se lee del entorno del servicio y nunca debe copiarse al navegador.
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

/**
 * Campos del contacto que admite la clasificación remota; métricas opcionales y notas describen el contexto enviado al modelo.
 */
interface ContactInput {
  track_id: string;
  domain: string;
  bearing?: number;
  range_nm?: number;
  speed_kts?: number;
  altitude_ft?: number;
  heading?: number;
  signal_signature?: string;
  notes?: string;
}

/**
 * Atiende OPTIONS para CORS y solicitudes JSON de clasificación.
 * Entrada: { contact } con track_id; salida: { result } o un error HTTP.
 * El resultado se devuelve al navegador; este servicio no escribe contactos en la base de datos.
 */
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    // Credencial privada solo del servicio; la interfaz del usuario nunca debe recibirla.
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const { contact } = (await req.json()) as { contact: ContactInput };
    if (!contact?.track_id) {
      return new Response(JSON.stringify({ error: "missing contact" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Instrucciones y heurísticas de clasificación para el modelo remoto; no cargan Llama ni YOLO.
    const systemPrompt = `Eres el subsistema de fusión de datos e IA de un Sistema de Combate (TCM) embarcado en una fragata de la Armada Nacional de Colombia.
Combinas inferencia tipo LLM (Llama) sobre parámetros cinemáticos/ESM con detección visual tipo YOLO sobre cámaras EO/IR.
Clasifica el contacto en: friend, hostile, neutral, suspect, unknown.
Identifica plataforma probable, incluyendo SISTEMAS NO TRIPULADOS (drones):
- Aéreos: fast-jet, anti-ship-missile, helo, patrol-aircraft, uav-recon, uav-kamikaze, loitering-munition
- Superficie: frigate, patrol-boat, fishing-vessel, cargo-ship, fast-attack-craft, usv-recon (drone naval reconocimiento), usv-kamikaze (drone naval suicida tipo Magura/Shahed-marine)
- Submarinos: submarine, uuv-recon (drone submarino reconocimiento), uuv-kamikaze (drone submarino suicida), torpedo
- Electrónicos: jammer, radar-emitter, comms-intercept, deception-source, drone-datalink
Heurística drones: USV kamikaze suelen ir 25-55kts en rumbo directo al buque; UAV recon vuelan 60-130kts a media altura; loitering munitions describen patrón circular antes de picada; UUV son lentos (<10kts) y silenciosos.
Asigna confianza 0-1 y razonamiento táctico breve (máx 140 chars, español).`;

    const userPrompt = `Contacto entrante:
Track: ${contact.track_id}
Dominio: ${contact.domain}
Marcación: ${contact.bearing ?? "?"}°
Distancia: ${contact.range_nm ?? "?"} nm
Velocidad: ${contact.speed_kts ?? "?"} kts
Altitud: ${contact.altitude_ft ?? "?"} ft
Rumbo: ${contact.heading ?? "?"}°
Firma ESM/EO: ${contact.signal_signature ?? "n/d"}
Notas: ${contact.notes ?? "n/d"}`;

    // Solicita un tool call JSON con clasificación, plataforma, confianza, razonamiento y recomendación.
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "classify_contact",
              description: "Devuelve clasificación táctica del contacto",
              parameters: {
                type: "object",
                properties: {
                  classification: {
                    type: "string",
                    enum: ["friend", "hostile", "neutral", "suspect", "unknown"],
                  },
                  platform_type: { type: "string" },
                  ai_confidence: { type: "number", minimum: 0, maximum: 1 },
                  ai_reasoning: { type: "string" },
                  recommended_action: { type: "string" },
                },
                required: ["classification", "platform_type", "ai_confidence", "ai_reasoning", "recommended_action"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "classify_contact" } },
      }),
    });

    // Propaga límites de uso (429), falta de créditos (402) y fallos del proveedor con errores HTTP.
    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit excedido. Reintente." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Créditos IA agotados." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const txt = await response.text();
      console.error("AI gateway error", response.status, txt);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    // Extrae los argumentos JSON de la primera herramienta; no ejecuta acciones tácticas recomendadas.
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    const args = toolCall ? JSON.parse(toolCall.function.arguments) : null;

    return new Response(JSON.stringify({ result: args }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("classify-contact error", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "unknown" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
