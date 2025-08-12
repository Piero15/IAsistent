import "dotenv/config";
import readline from "readline";
import OpenAI from "openai";

// Configurar cliente OpenRouter
const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "https://tusitio.com",
    "X-Title": "Chat CLI OpenRouter",
  },
});

// Historial de la conversación
let historial = [];

// Función para enviar mensajes
async function enviarMensaje(mensaje, usarHistorial = true) {
  const mensajes = usarHistorial
    ? [...historial, { role: "user", content: mensaje }]
    : [{ role: "user", content: mensaje }];

  try {
    const response = await client.chat.completions.create({
      model: "openai/gpt-4o",
      max_tokens: 500,
      messages: mensajes,
    });

    const respuesta = response.choices[0].message.content;
    if (usarHistorial) {
      historial.push({ role: "user", content: mensaje });
      historial.push({ role: "assistant", content: respuesta });
    }
    console.log(`\n🤖: ${respuesta}\n`);
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

// Configuración de la consola interactiva
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Tú: ",
});

// Iniciar chat
console.log(
  "💬 Chat con OpenRouter iniciado. Escribe /new para nueva conversación, /consul <pregunta> para consulta fuera de contexto."
);
rl.prompt();

rl.on("line", async (line) => {
  const input = line.trim();

  if (input === "/new") {
    historial = [];
    console.log("🆕 Conversación reiniciada.\n");
  } else if (input.startsWith("/consul ")) {
    const consulta = input.replace("/consul ", "").trim();
    console.log("🔍 Consulta fuera de contexto...");
    await enviarMensaje(consulta, false);
  } else if (input) {
    await enviarMensaje(input, true);
  }

  rl.prompt();
}).on("close", () => {
  console.log("👋 Chat finalizado.");
  process.exit(0);
});
