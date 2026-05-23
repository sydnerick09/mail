import crypto from "node:crypto";

const PAYSTACK_BASE_URL = "https://api.paystack.co";

export function requiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required`);
  }
  return value;
}

export function applicationFeeMinor() {
  return Number.parseInt(process.env.APPLICATION_FEE_MINOR || "2000", 10);
}

export function appUrl() {
  return (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
}

export function createReference(prefix = "bh") {
  return `${prefix}-${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;
}

export async function initializePaystackTransaction({ email, fullname }) {
  const secretKey = requiredEnv("PAYSTACK_SECRET_KEY");
  const reference = createReference("bh-paystack");
  const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      amount: applicationFeeMinor(),
      currency: process.env.PAYSTACK_CURRENCY || "KES",
      reference,
      callback_url: `${appUrl()}/payment?reference=${reference}`,
      metadata: {
        applicant_name: fullname || "",
        source: "business-hub-application-fee"
      },
      channels: ["card", "bank", "bank_transfer", "mobile_money"]
    })
  });

  const payload = await response.json();
  if (!response.ok || !payload.status) {
    throw new Error(payload.message || "Unable to initialize Paystack transaction");
  }

  return payload.data;
}

export async function verifyPaystackTransaction(reference) {
  const secretKey = requiredEnv("PAYSTACK_SECRET_KEY");
  const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`
    }
  });

  const payload = await response.json();
  if (!response.ok || !payload.status) {
    throw new Error(payload.message || "Unable to verify Paystack transaction");
  }

  return {
    status: payload.data.status === "success" ? "Verified" : "Pending",
    providerStatus: payload.data.status,
    reference: payload.data.reference,
    amount: payload.data.amount,
    currency: payload.data.currency,
    paidAt: payload.data.paid_at
  };
}

export function verifyPaystackSignature(rawBody, signature) {
  const secretKey = requiredEnv("PAYSTACK_SECRET_KEY");
  const hash = crypto.createHmac("sha512", secretKey).update(rawBody).digest("hex");
  if (!signature || signature.length !== hash.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(signature));
}

function mpesaBaseUrl() {
  return process.env.MPESA_ENVIRONMENT === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";
}

export function normalizeKenyanPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("254")) return digits;
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  return digits;
}

export async function getMpesaAccessToken() {
  const consumerKey = requiredEnv("MPESA_CONSUMER_KEY");
  const consumerSecret = requiredEnv("MPESA_CONSUMER_SECRET");
  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
  const response = await fetch(`${mpesaBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: {
      Authorization: `Basic ${auth}`
    }
  });

  const payload = await response.json();
  if (!response.ok || !payload.access_token) {
    throw new Error(payload.errorMessage || payload.error || "Unable to get M-Pesa access token");
  }

  return payload.access_token;
}

export async function initiateMpesaStkPush({ phone, fullname }) {
  const token = await getMpesaAccessToken();
  const shortcode = requiredEnv("MPESA_SHORTCODE");
  const passkey = requiredEnv("MPESA_PASSKEY");
  const timestamp = new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");
  const accountReference = createReference("BH");
  const callbackUrl = `${appUrl()}/api/payments/webhook?provider=mpesa`;

  const response = await fetch(`${mpesaBaseUrl()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: process.env.MPESA_TRANSACTION_TYPE || "CustomerPayBillOnline",
      Amount: Math.max(1, Math.round(applicationFeeMinor() / 100)),
      PartyA: normalizeKenyanPhone(phone),
      PartyB: shortcode,
      PhoneNumber: normalizeKenyanPhone(phone),
      CallBackURL: callbackUrl,
      AccountReference: accountReference,
      TransactionDesc: `Business Hub application fee${fullname ? ` - ${fullname}` : ""}`
    })
  });

  const payload = await response.json();
  if (!response.ok || payload.ResponseCode !== "0") {
    throw new Error(payload.errorMessage || payload.ResponseDescription || "Unable to initiate M-Pesa STK Push");
  }

  return {
    accountReference,
    checkoutRequestId: payload.CheckoutRequestID,
    merchantRequestId: payload.MerchantRequestID,
    responseDescription: payload.ResponseDescription,
    status: "Pending"
  };
}
