"use client";

import { useEffect, useMemo, useState } from "react";
import { countries, isUsApplicant, nextApplicationStep } from "@/lib/data";

function FormMessage({ children, tone = "success" }) {
  if (!children) return null;
  const color = tone === "error" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-teal-200 bg-teal-50 text-teal-900";
  return <p className={`rounded-lg border px-4 py-3 text-sm font-bold ${color}`}>{children}</p>;
}

export function RegisterForm() {
  const [country, setCountry] = useState("United States");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (form.get("password") !== form.get("confirmPassword")) {
      setError("Passwords must match.");
      return;
    }
    const response = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(form.entries()))
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.message || "Registration failed.");
      return;
    }
    localStorage.setItem("businessHubCountry", country);
    setMessage(payload.message);
  }

  return (
    <form onSubmit={submit} className="surface grid gap-4 p-5">
      <FormMessage tone="error">{error}</FormMessage>
      <FormMessage>{message}</FormMessage>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="field">
          <label htmlFor="fullname">Full name</label>
          <input id="fullname" name="fullname" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" minLength={8} required autoComplete="new-password" />
        </div>
        <div className="field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input id="confirmPassword" name="confirmPassword" type="password" minLength={8} required autoComplete="new-password" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="country">Country</label>
        <select id="country" name="country" value={country} onChange={(event) => setCountry(event.target.value)}>
          {countries.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
        {isUsApplicant(country)
          ? "USA applicants continue directly to application review after the form."
          : "Non-USA applicants will see the $20 application fee step after submitting application details."}
      </p>
      <button className="btn btn-primary focus-ring" type="submit">Create account</button>
    </form>
  );
}

export function LoginForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries()))
    });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload.message || "Login failed.");
      return;
    }
    setMessage(payload.message);
  }

  return (
    <form onSubmit={submit} className="surface grid gap-4 p-5">
      <FormMessage tone="error">{error}</FormMessage>
      <FormMessage>{message}</FormMessage>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" />
      </div>
      <label className="flex items-center gap-2 text-sm font-bold text-slate-600">
        <input type="checkbox" name="remember" className="h-4 w-4" />
        Remember me
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-primary focus-ring" type="submit">Login</button>
        <button className="btn btn-secondary focus-ring" type="button" onClick={() => setMessage("Password reset email queued in demo mode.")}>
          Reset password
        </button>
      </div>
    </form>
  );
}

export function ApplicationForm() {
  const [country, setCountry] = useState("United States");
  const [message, setMessage] = useState("");
  const nextStep = nextApplicationStep(country);

  useEffect(() => {
    setCountry(localStorage.getItem("businessHubCountry") || "United States");
  }, []);

  async function submit(event) {
    event.preventDefault();
    const response = await fetch("/api/application", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries()))
    });
    const payload = await response.json();
    localStorage.setItem("businessHubCountry", country);
    setMessage(`${payload.message} Next step: ${nextStep === "payment" ? "complete the payment requirement." : "application review."}`);
  }

  return (
    <form onSubmit={submit} className="surface grid gap-5 p-5">
      <FormMessage>{message}</FormMessage>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="field"><label htmlFor="fullname">Full name</label><input id="fullname" name="fullname" required /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
        <div className="field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" required /></div>
        <div className="field">
          <label htmlFor="country">Country</label>
          <select id="country" name="country" value={country} onChange={(event) => setCountry(event.target.value)}>
            {countries.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <div className="field"><label htmlFor="address">Address</label><input id="address" name="address" required /></div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="field"><label htmlFor="skills">Skills or experience</label><textarea id="skills" name="skills" required /></div>
        <div className="field"><label htmlFor="device">Device type</label><select id="device" name="device"><option>Computer</option><option>Tablet</option><option>Phone</option><option>Shared device</option></select></div>
        <div className="field"><label htmlFor="internet">Internet availability</label><select id="internet" name="internet"><option>Stable daily access</option><option>Mostly stable</option><option>Limited access</option></select></div>
        <div className="field"><label htmlFor="hours">Daily working hours</label><input id="hours" name="hours" type="number" min="1" max="12" required /></div>
      </div>
      <div className="field"><label htmlFor="schedule">Availability schedule</label><textarea id="schedule" name="schedule" placeholder="Example: Monday to Friday, 7 PM to 10 PM" required /></div>
      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <label className="flex gap-2"><input type="checkbox" required /> I agree to the Terms & Conditions.</label>
        <label className="flex gap-2"><input type="checkbox" required /> I accept the Privacy Policy.</label>
      </div>
      <button className="btn btn-primary focus-ring" type="submit">
        Submit application
      </button>
    </form>
  );
}

export function PaymentPanel() {
  const [country, setCountry] = useState("Kenya");
  const [method, setMethod] = useState("Paystack");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const isUs = useMemo(() => isUsApplicant(country), [country]);

  useEffect(() => {
    setCountry(localStorage.getItem("businessHubCountry") || "Kenya");
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (isUs) {
      setMessage("USA applicant detected. Payment skipped and application moved to review.");
      return;
    }
    const endpoint = method === "M-Pesa" ? "/api/payments/mpesa" : "/api/payments/paystack";
    const response = await fetch(endpoint, {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries()))
    });
    const payload = await response.json();
    if (!response.ok) {
      setMessage(payload.message || "Payment request failed.");
      return;
    }
    if (payload.authorizationUrl) {
      window.location.href = payload.authorizationUrl;
      return;
    }
    setReference(payload.reference || payload.checkoutRequestId || "");
    setMessage(payload.message);
  }

  async function verifyReference() {
    if (!reference) {
      setMessage("Enter a Paystack reference or wait for the M-Pesa callback before verification.");
      return;
    }
    const response = await fetch("/api/payments/paystack", {
      method: "POST",
      body: JSON.stringify({ action: "verify", reference })
    });
    const payload = await response.json();
    setMessage(payload.message || `Payment status: ${payload.paymentStatus}`);
  }

  return (
    <form onSubmit={submit} className="surface grid gap-5 p-5">
      <FormMessage>{message}</FormMessage>
      <div className="field">
        <label htmlFor="country">Applicant country</label>
        <select id="country" value={country} onChange={(event) => setCountry(event.target.value)}>
          {countries.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      {isUs ? (
        <div className="rounded-lg border border-teal-200 bg-teal-50 p-4 font-bold text-teal-900">
          Payment automatically skipped for USA applicants. Continue to dashboard review.
        </div>
      ) : (
        <>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-slate-800">
            <strong>$20 application fee notice:</strong> Non-USA applicants must complete payment verification before review continues.
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Paystack", "M-Pesa"].map((item) => (
              <button
                className={`btn focus-ring ${method === item ? "btn-primary" : "btn-secondary"}`}
                key={item}
                type="button"
                onClick={() => setMethod(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <input type="hidden" name="paymentMethod" value={method} />
          <input type="hidden" name="action" value="initialize" />
          <input type="hidden" name="amount" value="20" />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="field"><label htmlFor="fullname">Full name</label><input id="fullname" name="fullname" required /></div>
            <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
            <div className="field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" required /></div>
            <div className="field"><label htmlFor="receiptUrl">Receipt URL</label><input id="receiptUrl" name="receiptUrl" placeholder="Optional uploaded receipt link" /></div>
          </div>
          <button className="btn btn-primary focus-ring" type="submit">
            {method === "Paystack" ? "Open Paystack checkout" : "Send M-Pesa STK Push"}
          </button>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="field">
              <label htmlFor="reference">Transaction ID / reference</label>
              <input id="reference" value={reference} onChange={(event) => setReference(event.target.value)} placeholder="Paystack reference or M-Pesa checkout request ID" />
            </div>
            <button className="btn btn-secondary focus-ring mt-3" type="button" onClick={verifyReference}>
              Verify Paystack reference
            </button>
          </div>
        </>
      )}
    </form>
  );
}

export function ContactForm() {
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    const response = await fetch("/api/support", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget).entries()))
    });
    const payload = await response.json();
    setMessage(payload.message);
  }

  return (
    <form onSubmit={submit} className="surface grid gap-4 p-5">
      <FormMessage>{message}</FormMessage>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" required /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /></div>
      </div>
      <div className="field"><label htmlFor="topic">Topic</label><select id="topic" name="topic"><option>Application</option><option>Payment</option><option>Dashboard</option><option>Task support</option></select></div>
      <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" required /></div>
      <button className="btn btn-primary focus-ring" type="submit">Send message</button>
    </form>
  );
}
