import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const audioPath = path.join(process.cwd(), "public", "media", "backsound.mp3");
  const available = fs.existsSync(audioPath);
  return NextResponse.json({ available });
}
