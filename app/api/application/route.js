import { NextResponse } from "next/server";
import { nextApplicationStep } from "@/lib/data";

export async function POST(request) {
  const body = await request.json();

  if (!body.fullname || !body.email || !body.country || !body.skills) {
    return NextResponse.json({ message: "Applicant details and work information are required." }, { status: 400 });
  }

  return NextResponse.json({
    message: "Application submitted in demo mode.",
    applicationStatus: "Pending Review",
    nextStep: nextApplicationStep(body.country)
  });
}
