import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";
import { prisma } from "@/lib/db";

// GET /api/accounts — List connected accounts
export async function GET() {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const accounts = await prisma.account.findMany({
    where: { user: { clerkId: userId } },
    orderBy: { createdAt: "desc" },
  });

  // Don't expose encrypted cookies
  const safe = accounts.map(({ encryptedCookies, ...rest }) => rest);
  return NextResponse.json(safe);
}

// POST /api/accounts — Connect a new account (save cookies)
export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { platform, username, cookies } = body;

  const user = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Encrypt cookies
  const { encrypt } = await import("@/lib/utils");
  const encryptedCookies = await encrypt(JSON.stringify(cookies));

  const account = await prisma.account.upsert({
    where: {
      userId_platform_username: {
        userId: user.id,
        platform,
        username,
      },
    },
    update: {
      encryptedCookies,
      isActive: true,
      lastUsedAt: new Date(),
    },
    create: {
      userId: user.id,
      platform,
      username,
      encryptedCookies,
      isActive: true,
    },
  });

  return NextResponse.json({ id: account.id, platform: account.platform }, { status: 201 });
}
