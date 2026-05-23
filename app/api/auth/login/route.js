import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  if (!body.email || !body.password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  return NextResponse.json({
    message: "Login successful in demo mode. Replace with hashed-password validation and secure JWT cookies for production.",
    session: "demo-session-token"
  });
}
