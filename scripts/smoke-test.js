const fs = require("fs");
const path = require("path");

const required = [
  "app/page.js",
  "app/layout.js",
  "app/register/page.js",
  "app/login/page.js",
  "app/apply/page.js",
  "app/payment/page.js",
  "app/dashboard/page.js",
  "app/admin/page.js",
  "app/help/page.js",
  "app/legal/[slug]/page.js",
  "app/api/auth/register/route.js",
  "app/api/auth/login/route.js",
  "app/api/application/route.js",
  "app/api/payments/paystack/route.js",
  "app/api/payments/mpesa/route.js",
  "app/api/payments/webhook/route.js",
  "components/Forms.jsx",
  "lib/data.js",
  "postcss.config.mjs",
  "next.config.mjs"
];

const missing = required.filter((file) => !fs.existsSync(path.join(process.cwd(), file)));

if (missing.length) {
  console.error(`Missing required files:\n${missing.join("\n")}`);
  process.exit(1);
}

console.log("Business Hub smoke test passed.");
