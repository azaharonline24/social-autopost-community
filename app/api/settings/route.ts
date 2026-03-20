import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";

// GET /api/settings — Get user settings
export async function GET() {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
    include: { settings: true },
  });

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Create default settings if none exist
  if (!user.settings) {
    const settings = await prisma.userSettings.create({
      data: { userId: user.id },
    });
    return NextResponse.json(settings);
  }

  return NextResponse.json(user.settings);
}

// PUT /api/settings — Update user settings
export async function PUT(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const body = await req.json();
  const {
    preferredAIProvider,
    preferredAIModel,
    ollamaUrl,
    ollamaModel,
    timezone,
    activeHoursStart,
    activeHoursEnd,
    growthEnabled,
    dailyLikeLimit,
    dailyCommentLimit,
    dailyFollowLimit,
    engagementDelay,
  } = body;

  const settings = await prisma.userSettings.upsert({
    where: { userId: user.id },
    update: {
      ...(preferredAIProvider && { preferredAIProvider }),
      ...(preferredAIModel && { preferredAIModel }),
      ...(ollamaUrl && { ollamaUrl }),
      ...(ollamaModel && { ollamaModel }),
      ...(timezone && { timezone }),
      ...(activeHoursStart !== undefined && { activeHoursStart }),
      ...(activeHoursEnd !== undefined && { activeHoursEnd }),
      ...(growthEnabled !== undefined && { growthEnabled }),
      ...(dailyLikeLimit && { dailyLikeLimit }),
      ...(dailyCommentLimit && { dailyCommentLimit }),
      ...(dailyFollowLimit && { dailyFollowLimit }),
      ...(engagementDelay && { engagementDelay }),
    },
    create: {
      userId: user.id,
      preferredAIProvider: preferredAIProvider || "openai",
      preferredAIModel: preferredAIModel || "gpt-4o-mini",
      ollamaUrl: ollamaUrl || "http://localhost:11434",
      ollamaModel: ollamaModel || "llama3.1:8b",
      timezone: timezone || "UTC",
      activeHoursStart: activeHoursStart ?? 8,
      activeHoursEnd: activeHoursEnd ?? 22,
      growthEnabled: growthEnabled ?? false,
      dailyLikeLimit: dailyLikeLimit ?? 50,
      dailyCommentLimit: dailyCommentLimit ?? 10,
      dailyFollowLimit: dailyFollowLimit ?? 20,
      engagementDelay: engagementDelay ?? 120,
    },
  });

  return NextResponse.json(settings);
}
