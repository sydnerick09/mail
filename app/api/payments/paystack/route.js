import { NextResponse } from "next/server";
import { initializePaystackTransaction, verifyPaystackTransaction } from "@/lib/payments";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();

    if (body.action === "verify") {
      if (!body.reference) {
        return NextResponse.json({ message: "Paystack reference is required." }, { status: 400 });
      }

      const verification = await verifyPaystackTransaction(body.reference);
      return NextResponse.json({
        message: `Paystack transaction ${verification.status.toLowerCase()}.`,
        paymentStatus: verification.status,
        verification
      });
    }

    if (!body.email) {
      return NextResponse.json({ message: "Email is required to initialize Paystack checkout." }, { status: 400 });
    }

    const transaction = await initializePaystackTransaction(body);
    return NextResponse.json({
      message: "Paystack checkout initialized.",
      authorizationUrl: transaction.authorization_url,
      accessCode: transaction.access_code,
      reference: transaction.reference,
      paymentStatus: "Pending"
    });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
