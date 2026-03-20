import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";

// GET /api/analytics — Get user analytics
export async function GET() {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
    include: {
      _count: {
        select: {
          posts: true,
          accounts: true,
        },
      },
    },
  });

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Post stats
  const postStats = await prisma.post.groupBy({
    by: ["status"],
    where: { userId: user.id },
    _count: { id: true },
  });

  // Recent posts
  const recentPosts = await prisma.post.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 10,
    include: { account: true },
  });

  // AI usage this month
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const aiUsage = await prisma.aIUsage.aggregate({
    where: {
      userId: user.id,
      createdAt: { gte: startOfMonth },
    },
    _sum: {
      inputTokens: true,
      outputTokens: true,
      cost: true,
    },
    _count: { id: true },
  });

  // Account stats
  const accounts = await prisma.account.findMany({
    where: { userId: user.id },
    select: {
      platform: true,
      followers: true,
      following: true,
      isActive: true,
    },
  });

  return NextResponse.json({
    user: {
      plan: user.plan,
      totalPosts: user._count.posts,
      totalAccounts: user._count.accounts,
    },
    posts: {
      byStatus: postStats.reduce((acc, s) => {
        acc[s.status] = s._count.id;
        return acc;
      }, {} as Record<string, number>),
      recent: recentPosts,
    },
    ai: {
      totalGenerations: aiUsage._count.id,
      totalTokens: (aiUsage._sum.inputTokens || 0) + (aiUsage._sum.outputTokens || 0),
      totalCost: aiUsage._sum.cost || 0,
    },
    accounts,
  });
}
