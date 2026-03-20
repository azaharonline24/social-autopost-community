import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { generateContent } from "@/lib/ai";

// POST /api/ai/bulk — Generate posts for all platforms from one idea
export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { topic, tone = "casual", provider, platforms } = body;

    if (!topic) {
      return NextResponse.json({ error: "topic is required" }, { status: 400 });
    }

    const targetPlatforms = platforms || ["x", "instagram", "facebook", "linkedin"];

    // Generate content for each platform in parallel
    const results = await Promise.allSettled(
      targetPlatforms.map(async (platform: string) => {
        const content = await generateContent({
          prompt: `Write a ${platform} post about: ${topic}`,
          platform: platform as "x" | "instagram" | "facebook" | "linkedin" | "youtube",
          tone: tone as "professional" | "casual" | "witty" | "educational",
          provider,
        });
        return { platform, content };
      })
    );

    const posts = results.map((result, i) => {
      if (result.status === "fulfilled") {
        return result.value;
      }
      return {
        platform: targetPlatforms[i],
        content: null,
        error: result.reason?.message || "Generation failed",
      };
    });

    return NextResponse.json({ posts });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Bulk generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
