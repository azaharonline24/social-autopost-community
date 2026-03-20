// AI Content Generation
// Supports: OpenAI, Anthropic, Google, Groq, Ollama

type AIProvider = "openai" | "anthropic" | "google" | "groq" | "ollama";

interface GenerateOptions {
  prompt: string;
  platform: "x" | "instagram" | "facebook" | "linkedin" | "youtube";
  tone?: "professional" | "casual" | "witty" | "educational";
  provider?: AIProvider;
  model?: string;
}

const SYSTEM_PROMPTS: Record<string, string> = {
  x: `You write viral Twitter/X posts. Rules:
- Max 280 characters
- Use 2-3 relevant hashtags
- Hook in first line
- Conversational tone
- Include a call to action`,

  instagram: `You write Instagram captions. Rules:
- 150-300 words
- Use 20-30 hashtags at the end
- Start with a hook
- Include emojis naturally
- End with a question or CTA`,

  linkedin: `You write professional LinkedIn posts. Rules:
- 800-1500 characters
- Professional but engaging tone
- Use line breaks for readability
- No hashtags in body (add 3-5 at end)
- Include a personal insight or story`,

  facebook: `You write Facebook posts. Rules:
- 100-300 words
- Conversational and friendly
- Ask questions to drive engagement
- Use emojis sparingly
- Include a clear CTA`,

  youtube: `You write YouTube descriptions. Rules:
- First 2 lines are most important
- Include keywords naturally
- Add timestamps if relevant
- Include social links
- 5-10 relevant tags`,
};

export async function generateContent(options: GenerateOptions) {
  const { prompt, platform, tone = "casual", provider = "openai" } = options;

  const systemPrompt = `${SYSTEM_PROMPTS[platform]}\n\nTone: ${tone}`;

  // Route to appropriate provider
  switch (provider) {
    case "openai":
      return callOpenAI(systemPrompt, prompt, options.model || "gpt-4o-mini");
    case "anthropic":
      return callAnthropic(systemPrompt, prompt, options.model || "claude-3-haiku-20240307");
    case "google":
      return callGoogle(systemPrompt, prompt, options.model || "gemini-1.5-flash");
    case "groq":
      return callGroq(systemPrompt, prompt, options.model || "llama-3.1-70b-versatile");
    case "ollama":
      return callOllama(systemPrompt, prompt, options.model || "llama3.1:8b");
    default:
      return callOpenAI(systemPrompt, prompt, "gpt-4o-mini");
  }
}

async function callOpenAI(system: string, prompt: string, model: string) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
}

async function callAnthropic(system: string, prompt: string, model: string) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      system,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
    }),
  });
  const data = await response.json();
  return data.content[0].text;
}

async function callGoogle(system: string, prompt: string, model: string) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GOOGLE_AI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${system}\n\n${prompt}` }] }],
      }),
    }
  );
  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

async function callGroq(system: string, prompt: string, model: string) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
}

async function callOllama(system: string, prompt: string, model: string) {
  const ollamaUrl = process.env.OLLAMA_URL || "http://localhost:11434";
  const response = await fetch(`${ollamaUrl}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      system,
      prompt,
      stream: false,
    }),
  });
  const data = await response.json();
  return data.response;
}
