# 00. Hudson Software Studio — Public Storefront, Bundle Pricing & Subscription Gatekeeper

The public flagship website for Nick's 17-product Micro-SaaS Studio:
- **Public Storefront (`http://localhost:3100`):** Industry Suite switcher (Real Estate, Contractors, Agencies, Hospitality), interactive Mix-and-Match Bundle Pricing Calculator (10% / 15% / 20% off + Annual 2-months-free), Competitor Comparison Matrix, and Free Done-For-You Sample Lead Form.
- **Live Server-Side Subscription Portal (`http://localhost:3100/portal`):** Demonstrates real server-enforced SaaS paywall protection. Subscribers can ONLY run apps included in their paid bundle while their Stripe subscription status is `active`.
- **Admin Billing & Stripe Webhook Simulator (`http://localhost:3100/admin`):** Toggle any subscriber between `active`, `past_due`, and `canceled` (simulating Stripe webhooks) and watch protected tools lock instantly with `HTTP 402 Payment Required`!

## Run Locally
Double-click `start.bat` (or run `node server.mjs`) and open `http://localhost:3100`.
