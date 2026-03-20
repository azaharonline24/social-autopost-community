import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";

// POST /api/media/upload — Upload media files
export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    // For MVP: store as base64 data URLs
    // In production: upload to Supabase Storage or S3
    const uploadedUrls = await Promise.all(
      files.map(async (file) => {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const base64 = buffer.toString("base64");
        const mimeType = file.type;
        return `data:${mimeType};base64,${base64}`;
      })
    );

    return NextResponse.json({ urls: uploadedUrls });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
