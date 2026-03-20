import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";

// POST /api/scheduler — Run scheduled posts (called by cron)
export async function POST(req: Request) {
  // Verify cron secret
  const cronSecret = req.headers.get("x-cron-secret");
  if (cronSecret !== process.env.ENGINE_SECRET) {
    return new Response("Unauthorized", { status: 401 });
  }

  const now = new Date();

  // Find posts scheduled for now (within 5 minute window)
  const scheduledPosts = await prisma.post.findMany({
    where: {
      status: "SCHEDULED",
      scheduledAt: {
        lte: now,
        gte: new Date(now.getTime() - 5 * 60 * 1000), // 5 min ago
      },
    },
    include: {
      account: true,
      user: true,
    },
    take: 10, // Process 10 at a time
  });

  const results = [];

  for (const post of scheduledPosts) {
    try {
      // Mark as publishing
      await prisma.post.update({
        where: { id: post.id },
        data: { status: "PUBLISHING" },
      });

      // Call engine to post
      const engineUrl = process.env.ENGINE_URL || "http://localhost:8001";
      const response = await fetch(`${engineUrl}/post`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.ENGINE_SECRET}`,
        },
        body: JSON.stringify({
          platform: post.platform,
          content: post.content,
          media_urls: post.mediaUrls,
          profile_dir: `${post.account.platform}/${post.account.id}`,
        }),
      });

      const result = await response.json();

      if (result.status === "posted") {
        await prisma.post.update({
          where: { id: post.id },
          data: {
            status: "PUBLISHED",
            publishedAt: now,
            platformPostId: result.post_id,
          },
        });
        results.push({ id: post.id, status: "published" });
      } else {
        // Retry logic
        const retries = post.retryCount + 1;
        await prisma.post.update({
          where: { id: post.id },
          data: {
            status: retries >= 3 ? "FAILED" : "SCHEDULED",
            retryCount: retries,
            errorMessage: result.message || "Unknown error",
          },
        });
        results.push({ id: post.id, status: retries >= 3 ? "failed" : "retrying" });
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      await prisma.post.update({
        where: { id: post.id },
        data: {
          status: "FAILED",
          errorMessage: message,
        },
      });
      results.push({ id: post.id, status: "failed", error: message });
    }
  }

  return Response.json({
    processed: results.length,
    results,
  });
}
