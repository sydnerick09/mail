import { NextResponse } from "next/server";
import { nextApplicationStep } from "@/lib/data";

export async function POST(request) {
  const body = await request.json();

  if (!body.fullname || !body.email || !body.password || !body.country) {
    return NextResponse.json({ message: "Full name, email, password, and country are required." }, { status: 400 });
  }

  if (body.password.length < 8) {
    return NextResponse.json({ message: "Password must be at least 8 characters." }, { status: 400 });
  }

  return NextResponse.json({
    message: "Account created in demo mode. Verification email queued.",
    session: "demo-session-token",
    nextStep: nextApplicationStep(body.country)
  });
}
