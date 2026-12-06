import { NextResponse } from "next/server";

export async function POST(request: Request) {
  return NextResponse.json({
    success: true,
    message: "AI chat API route is working",
  });
}