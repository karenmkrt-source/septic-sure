# Septic Sure — Website

A production-ready marketing + e-commerce website for **Septic Sure**, a
bio-active septic tank treatment powder for the Indian household-care
market. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** for styling
- **lucide-react** for icons
- Cart state via React Context + `localStorage` (no external database)
- Checkout scaffolded for **Razorpay** (test-mode friendly), with Cash on
  Delivery and WhatsApp ordering as working alternatives out of the box

No external database is used. All product and business content lives in one
file: [`src/data/siteContent.ts`](src/data/siteContent.ts).

## Getting started

### 1. Install Node.js

You need Node.js 18.18+ (20/22 LTS recommended). If you don't have it,
download it from [nodejs.org](https://nodejs.org).

### 2. Install dependencies

```bash
npm install
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Other scripts

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
npm run build      # Production build
npm run start      # Run the production build locally
```

## Project structure

```
src/
  app/                    Routes (App Router)
    page.tsx              Homepage (all marketing sections)
    product/               Product detail page
    cart/                  Full cart page
    checkout/              Checkout (COD / WhatsApp / Razorpay)
    order-confirmation/    Post-checkout confirmation
    privacy-policy/ ...    Legal pages
    api/razorpay/create-order/route.ts   Server-side Razorpay order creation
    sitemap.ts, robots.ts  SEO plumbing
  components/
    layout/                Header, Footer, AnnouncementBar
    home/                  Homepage sections (Hero, FAQ, Contact, etc.)
    product/               Product gallery, quantity selector, detail view
    cart/                  Cart drawer
    legal/                 Shared legal-page layout
    ui/                    Buttons, Accordion, Icon map, etc.
  data/
    siteContent.ts         ⭐ All editable business/product/legal content
  lib/
    cart-context.tsx       Cart state (Context + localStorage)
    schema.ts               JSON-LD structured data helpers
    format.ts, types.ts
public/
  images/                  Pouch product photography (cropped from your
                            supplied artwork) — pouch-front.png, pouch-back.png
```

## Editing content

**Everything editable lives in [`src/data/siteContent.ts`](src/data/siteContent.ts).**
Open that file and update:

- Brand details, contact info, registered address, GSTIN, grievance officer
- Product name, price, MRP, dosage, formulation description, storage,
  precautions
- Benefits, FAQ answers, suitable applications, comparison copy
- Payment method toggles (`paymentMethods`)
- SEO defaults (site URL, meta description, keywords)

### Placeholders you must replace before launch

Search the file for `VERIFY BEFORE LAUNCH` and `PENDING`. Nothing has been
invented — no certifications, lab results, dosage numbers, tank capacities,
prices or performance claims are real. Each bracketed placeholder marks a
fact only you (or your manufacturer) can confirm, for example:

- `product.price.amount` / `product.price.mrp` — currently `null`, which
  renders as "Price to be announced" until set
- `product.dosage.initialUse` / `regularUse`
- `contact.*`, `legalIdentifiers.*` (GSTIN, manufacturer/packer/marketer)
- `seoDefaults.siteUrl` (also settable via `NEXT_PUBLIC_SITE_URL` env var)

The five legal pages (`/privacy-policy`, `/terms-and-conditions`,
`/shipping-policy`, `/cancellation-and-refund-policy`, `/disclaimer`) are
editable templates — each carries an on-page notice that they are not
finalized legal advice and must be reviewed by a qualified professional.

### Replacing the product image

The supplied pouch artwork was cropped into two files already committed to
`public/images/`: `pouch-front.png` and `pouch-back.png`. To swap in new
artwork, replace those files (same filenames) or update the paths in
`product.images` inside `siteContent.ts`.

## Cart & checkout

- Cart state persists in the browser via `localStorage` (key
  `septic-sure-cart-v1`) — no login or backend required.
- Checkout supports three independently toggleable channels, controlled in
  `paymentMethods` in `siteContent.ts`:
  - **Cash on Delivery** — enabled by default, fully functional (creates a
    local order reference and routes to the confirmation page).
  - **WhatsApp ordering** — enabled by default, opens a prefilled WhatsApp
    chat with the order details once `contact.whatsappNumber` is set.
  - **Razorpay** (UPI / cards / net banking) — disabled by default until you
    add credentials (see below).

### Enabling Razorpay (test mode)

1. Create a free [Razorpay](https://dashboard.razorpay.com) account and
   switch to **Test Mode**.
2. Go to **Settings → API Keys → Generate Test Key**. Copy the **Key Id**
   and **Key Secret**.
3. Copy `.env.example` to `.env.local` and fill in:
   ```
   RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
   RAZORPAY_KEY_SECRET=your_test_secret
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
   ```
   `RAZORPAY_KEY_SECRET` stays server-side (used only in
   `src/app/api/razorpay/create-order/route.ts`) and is never sent to the
   browser. The Key Id is safe to expose publicly and is used twice on
   purpose — once for the server route, once for the client widget.
4. In `src/data/siteContent.ts`, set `paymentMethods.razorpay.enabled = true`.
5. Restart the dev server. The "Place Order" button on `/checkout` will now
   create a Razorpay order server-side and open the Razorpay Checkout modal.
   Use Razorpay's [published test
   credentials](https://razorpay.com/docs/payments/payments/test-card-upi-details/)
   to simulate a payment — no real money moves in test mode.
6. Before going live, switch to Razorpay **Live Mode** keys and re-verify
   the integration; consider adding server-side signature verification of
   the payment callback for production hardening (not included in this
   starter, which focuses on a safe test-mode scaffold).

If Razorpay is left disabled (the default), the checkout page simply hides
that option and customers use Cash on Delivery or WhatsApp ordering instead
— the site is fully functional either way.

## Running locally

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.

## Deployment (recommended: Vercel)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
   Vercel auto-detects Next.js — no build configuration needed.
3. Add environment variables in the Vercel project settings
   (Project → Settings → Environment Variables), mirroring `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` (your production domain)
   - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`
     (only if enabling Razorpay)
4. Deploy. Every push to your main branch redeploys automatically.

## Before launch checklist

- [ ] Replace every `VERIFY BEFORE LAUNCH` / `PENDING` placeholder in
      `src/data/siteContent.ts`
- [ ] Confirm dosage, formulation and precaution copy against the final,
      approved product label
- [ ] Set final pricing (`product.price.amount`, `product.price.mrp`)
- [ ] Fill in GSTIN, manufacturer/packer/marketer details
- [ ] Have the five legal pages reviewed by a qualified professional
- [ ] Set `NEXT_PUBLIC_SITE_URL` to your real production domain
- [ ] Decide on Razorpay vs. COD/WhatsApp-only for launch
- [ ] Replace social links in `socialLinks` or remove unused platforms
- [ ] Run `npm run build` once more and fix any warnings introduced by your edits
