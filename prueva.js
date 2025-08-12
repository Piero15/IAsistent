import OpenAI from "openai";
import "dotenv/config";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY, // Usar variable de entorno
  defaultHeaders: {
    "HTTP-Referer": "https://tusitio.com", // Opcional: para estadísticas
    "X-Title": "Mi Proyecto con OpenRouter",
  },
});

(async () => {
  const response = await client.chat.completions.create({
    model: "openai/gpt-4o",
    max_tokens: 500,
    messages: [{ role: "user", content: "quien es mia kalifa" }],
  });

  console.log(response.choices[0].message.content);
})();
