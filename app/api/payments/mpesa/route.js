import { NextResponse } from "next/server";
import { initiateMpesaStkPush } from "@/lib/payments";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.phone) {
      return NextResponse.json({ message: "Phone number is required for M-Pesa STK Push." }, { status: 400 });
    }

    const payment = await initiateMpesaStkPush(body);
    return NextResponse.json({
      message: "M-Pesa STK Push sent. Complete the prompt on the phone, then wait for callback verification.",
      ...payment
    });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
