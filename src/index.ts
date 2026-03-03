import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.OPENAI_API_KEY!;
const API_URL = "https://api.openai.com/v1/chat/completions";

// 1️⃣ BASIC: Simple LLM call

export async function askLLM(prompt: string): Promise<string> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

// 2️⃣ STRUCTURED: JSON response with validation

export async function askLLMForJSON<T>(
  prompt: string,
  exampleOutput: T
): Promise<T> {
  const jsonPrompt = `${prompt}

Return response as valid JSON only. Example format:
${JSON.stringify(exampleOutput, null, 2)}`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: jsonPrompt }],
      response_format: { type: "json_object" },
    }),
  });

  const data = await response.json();
  const text = data.choices[0].message.content;
  return JSON.parse(text);
}

// 🚀 CLI - Command line se prompt dalo

async function main() {
  const prompt = process.argv.slice(2).join(" ");

  if (!prompt) {
    console.log('Usage: npx ts-node src/index.ts "your question here"');
    process.exit(1);
  }

  const answer = await askLLM(prompt);
  console.log(answer);
}

if (require.main === module) {
  main().catch(console.error);
}
