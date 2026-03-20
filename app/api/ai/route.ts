import { NextResponse } from "next/server";
import { generateContent } from "@/lib/ai";

// POST /api/ai — Generate content
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt, platform, tone, provider, model } = body;

    if (!prompt || !platform) {
      return NextResponse.json(
        { error: "prompt and platform are required" },
        { status: 400 }
      );
    }

    const content = await generateContent({
      prompt,
      platform,
      tone,
      provider,
      model,
    });

    return NextResponse.json({ content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
