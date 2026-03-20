import { NextResponse } from "next/server";

const ENGINE_URL = process.env.ENGINE_URL || "http://localhost:8001";
const ENGINE_SECRET = process.env.ENGINE_SECRET || "";

type EngineEndpoint =
  | "/health"
  | "/post"
  | "/engage"
  | "/session/save"
  | "/session/load"
  | "/session/list";

export async function callEngine(
  endpoint: EngineEndpoint,
  data?: Record<string, unknown>
) {
  const response = await fetch(`${ENGINE_URL}${endpoint}`, {
    method: data ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ENGINE_SECRET}`,
    },
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Engine error: ${response.status} - ${error}`);
  }

  return response.json();
}
