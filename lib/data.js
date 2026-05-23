export const company = {
  name: "Business Hub",
  email: "support@businesshub.example",
  phone: "+1 (555) 019-2088",
  address: "Remote operations desk",
  socials: ["LinkedIn", "X", "Facebook"]
};

export const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Kenya",
  "Nigeria",
  "Ghana",
  "South Africa",
  "India",
  "Philippines",
  "Brazil",
  "Germany",
  "Other"
];

export const benefits = [
  ["Remote", "Work from home with an internet-connected phone, tablet, or computer."],
  ["Flexible", "Choose daily windows that match your schedule and availability."],
  ["Weekly pay", "Approved workers can request weekly withdrawals after task review."],
  ["Beginner friendly", "Clear templates and review notes help new applicants get started."],
  ["Global access", "Applicants can apply from supported countries with country-specific review steps."]
];

export const howItWorks = [
  "Create account",
  "Submit application",
  "Complete payment if required outside the USA",
  "Get approved",
  "Start receiving tasks"
];

export const testimonials = [
  {
    name: "Amara K.",
    country: "Kenya",
    quote: "The dashboard made the approval process easy to follow. I always knew what was still pending.",
    amount: "$186.40",
    period: "first reviewed week"
  },
  {
    name: "Jason R.",
    country: "United States",
    quote: "I applied, skipped the payment step automatically, and received onboarding notes after review.",
    amount: "$92.15",
    period: "trial task batch"
  },
  {
    name: "Priya S.",
    country: "India",
    quote: "The task instructions are direct, and screenshots are uploaded from the same work area.",
    amount: "$241.80",
    period: "weekly payout example"
  }
];

export const faqs = [
  ["How do payments work?", "Approved workers complete assigned email response tasks. Earnings are reviewed, approved, and summarized weekly in the dashboard."],
  ["Who can apply?", "Adults with reliable internet, a valid email address, and availability for written email-response tasks may apply."],
  ["How long does approval take?", "Most complete applications are reviewed within 24 to 72 hours, depending on payment verification and queue volume."],
  ["What payment methods are supported?", "Applicant fee options include Paystack card or bank payment and M-Pesa where available. Worker withdrawals are configured after approval."],
  ["How do withdrawals work?", "Approved earnings can be withdrawn through supported local methods after task quality review and account verification."]
];

export const dashboard = {
  profile: {
    name: "Demo Worker",
    status: "Pending Review",
    country: "Kenya",
    email: "demo@businesshub.example"
  },
  statuses: ["Pending Review", "Payment Pending", "Approved", "Rejected", "Active Worker"],
  notifications: [
    "Application received and queued for review.",
    "Payment receipt upload is pending verification.",
    "Support replied to your onboarding question."
  ],
  tasks: [
    {
      title: "Reply template quality check",
      deadline: "Tomorrow, 5:00 PM",
      status: "Assigned",
      rating: "New"
    },
    {
      title: "Inbox categorization sample",
      deadline: "Friday, 2:00 PM",
      status: "In progress",
      rating: "92% accuracy target"
    }
  ],
  earnings: {
    available: "$0.00",
    pending: "$84.30",
    completed: 12,
    accuracy: "94%"
  }
};

export const adminStats = [
  ["Total users", "1,248"],
  ["Total payments", "$18,420"],
  ["Pending applications", "86"],
  ["Active workers", "412"],
  ["Revenue overview", "$4,920 this month"]
];

export const applicants = [
  ["Maya Johnson", "United States", "Pending Review", "Skipped"],
  ["Daniel Otieno", "Kenya", "Payment Pending", "Awaiting receipt"],
  ["Riya Patel", "India", "Approved", "Verified"],
  ["Kwame Mensah", "Ghana", "Rejected", "Refund review"]
];

export const legalPages = {
  terms: {
    title: "Terms & Conditions",
    body: [
      "Business Hub provides an application and task-management portal for remote email-response work. Applicants must provide accurate information and keep account credentials secure.",
      "Approval is not guaranteed. Task access depends on eligibility, verification, quality controls, and operational demand."
    ]
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "Business Hub collects applicant details, contact information, payment verification data, uploaded receipts, task submissions, and support messages to operate the service.",
      "Production deployments should connect this template to a secure database, encrypted secrets, access controls, and deletion workflows that match local privacy law."
    ]
  },
  refund: {
    title: "Refund Policy",
    body: [
      "Refund requests for application fees are reviewed when duplicate payments, failed verification, or documented billing errors occur.",
      "Refund tracking should be connected to your payment provider dashboard before accepting live payments."
    ]
  },
  payment: {
    title: "Payment Policy",
    body: [
      "Non-USA applicants may be asked to complete a disclosed application review fee before review continues. USA applicants skip this step automatically.",
      "Real Paystack and M-Pesa integrations must verify callbacks server-side before account status is changed to verified."
    ]
  },
  cookies: {
    title: "Cookie Policy",
    body: [
      "Business Hub may use session cookies, security cookies, and analytics cookies to keep accounts signed in and improve reliability.",
      "Production deployments should include a consent banner if required in the jurisdictions where you operate."
    ]
  }
};

export const databaseTables = [
  ["users", "id, fullname, email, password_hash, country, role, status, created_at"],
  ["applications", "user_id, skills, device_info, availability, application_status"],
  ["payments", "user_id, amount, transaction_id, payment_method, payment_status, receipt_url"],
  ["tasks", "task_id, title, instructions, assigned_to, deadline, task_status"],
  ["notifications", "user_id, message, read_status"],
  ["admins", "admin_id, email, password_hash"],
  ["activity_logs", "user_activity, login_history, payment_actions"]
];

export function isUsApplicant(country) {
  return country === "United States";
}

export function nextApplicationStep(country) {
  return isUsApplicant(country) ? "review" : "payment";
}
