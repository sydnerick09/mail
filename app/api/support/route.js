import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  if (!body.email || !body.message) {
    return NextResponse.json({ message: "Email and message are required." }, { status: 400 });
  }

  return NextResponse.json({
    message: "Support ticket created in demo mode. Email notification queued."
  });
}
