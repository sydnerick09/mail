import { NextResponse } from "next/server";
import { verifyPaystackSignature } from "@/lib/payments";

export const runtime = "nodejs";

export async function POST(request) {
  const provider = new URL(request.url).searchParams.get("provider");

  if (provider === "mpesa") {
    const event = await request.json();
    const callback = event.Body?.stkCallback;
    return NextResponse.json({
      message: "M-Pesa callback received. Persist this status to the payments table in production.",
      provider: "mpesa",
      checkoutRequestId: callback?.CheckoutRequestID,
      resultCode: callback?.ResultCode,
      paymentStatus: callback?.ResultCode === 0 ? "Verified" : "Failed"
    });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature");

  if (!verifyPaystackSignature(rawBody, signature)) {
    return NextResponse.json({ message: "Invalid Paystack webhook signature." }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  return NextResponse.json({
    message: "Paystack webhook verified. Persist this status to the payments table in production.",
    provider: "paystack",
    receivedType: event.event,
    reference: event.data?.reference,
    paymentStatus: event.event === "charge.success" ? "Verified" : "Pending"
  });
}
