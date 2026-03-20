import { NextResponse } from "next/server";

// POST /api/engine — Call Camoufox engine
export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (authHeader !== `Bearer ${process.env.ENGINE_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { action, data } = body;

    const engineUrl = process.env.ENGINE_URL || "http://localhost:8001";

    const response = await fetch(`${engineUrl}/${action}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.ENGINE_SECRET}`,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Engine call failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
