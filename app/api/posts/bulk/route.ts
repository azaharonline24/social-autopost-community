import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";

// POST /api/posts/bulk — Schedule bulk posts to multiple platforms
export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { posts } = body; // Array of { platform, content, scheduledAt }

    if (!posts || !Array.isArray(posts) || posts.length === 0) {
      return NextResponse.json({ error: "posts array is required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Get user's connected accounts
    const accounts = await prisma.account.findMany({
      where: { userId: user.id, isActive: true },
    });

    const accountMap = new Map(accounts.map((a) => [a.platform, a]));

    // Create posts
    const created = await Promise.all(
      posts.map(async (post: { platform: string; content: string; scheduledAt?: string }) => {
        const account = accountMap.get(post.platform);
        if (!account) {
          return { platform: post.platform, status: "skipped", reason: "No connected account" };
        }

        const created = await prisma.post.create({
          data: {
            userId: user.id,
            accountId: account.id,
            content: post.content,
            platform: post.platform as "X" | "INSTAGRAM" | "FACEBOOK" | "LINKEDIN" | "YOUTUBE",
            scheduledAt: post.scheduledAt ? new Date(post.scheduledAt) : null,
            status: post.scheduledAt ? "SCHEDULED" : "DRAFT",
          },
        });

        return { platform: post.platform, status: "created", id: created.id };
      })
    );

    return NextResponse.json({ created }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Bulk creation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
