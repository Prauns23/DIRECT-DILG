import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    await getPrisma().$queryRaw`SELECT 1`;
    return NextResponse.json({ database: "connected" });
  } catch (error) {
    console.error("Database health check failed:", error);
    return NextResponse.json({ database: "unavailable" }, { status: 503 });
  }
}
