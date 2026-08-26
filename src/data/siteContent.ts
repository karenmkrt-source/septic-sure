/**
 * SEPTIC SURE — Central Site Content & Configuration
 * ---------------------------------------------------
 * Every editable business fact used across the website lives in this file.
 * Update copy, pricing, contact details and legal information here — the
 * rest of the codebase reads from these objects instead of hard-coding text.
 *
 * Fields marked "VERIFY BEFORE LAUNCH" are placeholders. No certifications,
 * lab results, dosage figures, tank-capacity numbers, prices or performance
 * claims have been invented — replace every placeholder with confirmed,
 * manufacturer-approved information before the site goes live.
 */

export const brand = {
  name: "Septic Sure",
  legalName: "[VERIFY BEFORE LAUNCH: Legal company name, e.g. Septic Sure Home Care Pvt. Ltd.]",
  tagline: "Smarter Care for Your Septic Tank",
  shortDescription:
    "Bio-active septic tank treatment powder that supports the natural breakdown of organic waste, controls foul odour and helps maintain a healthier septic system.",
  countryOfOrigin: "India",
  madeInIndiaLabel: "Made in India",
};

export const contact = {
  customerCarePhone: "[VERIFY BEFORE LAUNCH: +91-XXXXXXXXXX]",
  customerCareEmail: "care@septicsure.example",
  businessEmail: "business@septicsure.example",
  whatsappNumber: "[VERIFY BEFORE LAUNCH: 91XXXXXXXXXX]",
  whatsappMessage: "Hi Septic Sure, I'd like to know more about your septic tank treatment powder.",
  registeredAddress: {
    line1: "[VERIFY BEFORE LAUNCH: Building / Street]",
    line2: "[VERIFY BEFORE LAUNCH: Area / Landmark]",
    city: "[VERIFY BEFORE LAUNCH: City]",
    state: "[VERIFY BEFORE LAUNCH: State]",
    pincode: "[VERIFY BEFORE LAUNCH: PIN code]",
    country: "India",
  },
  grievanceOfficer: {
    name: "[VERIFY BEFORE LAUNCH: Grievance Officer name]",
    email: "grievance@septicsure.example",
    phone: "[VERIFY BEFORE LAUNCH: +91-XXXXXXXXXX]",
  },
  supportHours: "[VERIFY BEFORE LAUNCH: e.g. Mon–Sat, 9:00 AM – 6:00 PM IST]",
};

export const legalIdentifiers = {
  gstin: "[VERIFY BEFORE LAUNCH: GSTIN]",
  manufacturer: "[VERIFY BEFORE LAUNCH: Manufacturer name & address]",
  packer: "[VERIFY BEFORE LAUNCH: Packer name & address]",
  marketer: "[VERIFY BEFORE LAUNCH: Marketer name & address]",
  fssaiOrOtherLicense: "[VERIFY BEFORE LAUNCH: Any applicable license/registration number, if required]",
};

/**
 * Primary product. Pack size, price, dosage and shelf life are all
 * placeholders pending confirmation from the manufacturer / final label.
 */
export const product = {
  slug: "septic-sure-bio-active-powder",
  name: "Septic Sure Bio-Active Septic Tank Treatment Powder",
  shortName: "Septic Sure Treatment Powder",
  category: "Septic Tank Cleaning Powder",
  formula: "Bacteria + Enzyme Formula",
  netQuantity: "250 g", // VERIFY BEFORE LAUNCH if additional pack sizes are introduced
  images: {
    front: "/images/pouch-front.png",
    back: "/images/pouch-back.png",
  },
  price: {
    amount: null as number | null, // VERIFY BEFORE LAUNCH: selling price in INR
    mrp: null as number | null, // VERIFY BEFORE LAUNCH: MRP inclusive of all taxes
    currency: "INR",
    taxNote: "Inclusive of all taxes",
    displayPlaceholder: "Price to be announced",
  },
  highlights: [
    "Helps break down organic waste and sludge",
    "Supports smooth functioning of septic tanks",
    "Helps control foul odour",
    "Helps maintain a cleaner, healthier system",
  ],
  formulationDescription:
    "[VERIFY BEFORE LAUNCH: Final ingredient / formulation description as approved for the product label — e.g. specific bacterial strains, enzyme types and carrier base.]",
  dosage: {
    initialUse: "[VERIFY BEFORE LAUNCH: e.g. XXX g for a septic tank up to XXXX L]",
    regularUse: "[VERIFY BEFORE LAUNCH: e.g. XXX g once every X weeks/months]",
    note: "Always follow the dosage and usage instructions printed on the final product label.",
  },
  storage: "Store in a cool, dry place. Keep the pouch sealed after use.",
  precautions: [
    "Keep out of reach of children.",
    "Avoid contact with eyes.",
    "Do not ingest.",
    "Wash hands after use.",
  ],
  shelfLife: "[VERIFY BEFORE LAUNCH: Best before / shelf life period]",
  batchInfo: "[VERIFY BEFORE LAUNCH: Batch number format / traceability note]",
};

export const usageSteps = [
  {
    step: 1,
    title: "Mix",
    description: "Mix the required quantity of powder in water.",
    icon: "beaker" as const,
  },
  {
    step: 2,
    title: "Pour",
    description: "Pour the solution into the toilet or directly into the septic tank.",
    icon: "cup" as const,
  },
  {
    step: 3,
    title: "Flush",
    description: "Flush with water. For best results, use regularly.",
    icon: "toilet" as const,
  },
];

export const warningSignsSection = {
  heading: "Is Your Septic System Showing Warning Signs?",
  intro:
    "These signs may point to a septic system under strain. Septic Sure is designed for regular biological maintenance — it is not a substitute for a professional assessment, repairs, or pumping where those are needed.",
  signs: [
    {
      title: "Persistent Foul Odour",
      description:
        "Ongoing bad smells near the tank, drains or yard can signal an imbalance in the septic system.",
      icon: "wind" as const,
    },
    {
      title: "Slow Drainage",
      description:
        "Sinks, toilets or drains taking longer than usual to empty can indicate a septic system under load.",
      icon: "droplets" as const,
    },
    {
      title: "Frequent Buildup",
      description:
        "Needing more frequent pumping than expected may point to excess sludge accumulation.",
      icon: "layers" as const,
    },
    {
      title: "Overflow or Backflow Concerns",
      description:
        "Water pooling near the tank or backing up indoors should be assessed by a professional promptly.",
      icon: "alert-triangle" as const,
    },
  ],
};

export const howItWorks = {
  heading: "How Biological Septic Treatment Works",
  intro:
    "Septic Sure introduces beneficial bacteria and enzymes into your septic system to support the processes that already happen naturally inside a healthy tank.",
  stages: [
    {
      title: "Organic Waste",
      description: "Household waste enters the septic tank through everyday use.",
      icon: "trash" as const,
    },
    {
      title: "Beneficial Bacteria & Enzymes",
      description: "Septic Sure adds a concentrated dose of bacteria and enzymes to the tank.",
      icon: "flask-conical" as const,
    },
    {
      title: "Biological Breakdown",
      description: "These microorganisms work to help break down organic material in the waste.",
      icon: "recycle" as const,
    },
    {
      title: "Better-Maintained System",
      description: "Regular use is intended to support a cleaner, more balanced septic system over time.",
      icon: "shield-check" as const,
    },
  ],
  disclaimer:
    "Results depend on usage consistency, household load and the existing condition of the septic system.",
};

export const benefits = [
  {
    title: "Supports Organic-Waste Breakdown",
    description: "Helps the natural biological breakdown of waste inside the septic tank.",
    icon: "flask-conical" as const,
  },
  {
    title: "Helps Reduce Sludge Accumulation",
    description: "Regular use is intended to help manage the buildup of solid waste over time.",
    icon: "layers" as const,
  },
  {
    title: "Controls Unpleasant Odours",
    description: "Helps control foul odour associated with septic tank activity.",
    icon: "wind" as const,
  },
  {
    title: "Supports Smoother Septic Performance",
    description: "Intended to support the overall functioning of a well-maintained septic system.",
    icon: "gauge" as const,
  },
  {
    title: "Easy Household Application",
    description: "A simple mix, pour and flush routine designed for everyday household use.",
    icon: "home" as const,
  },
  {
    title: "Non-Corrosive Biological Approach",
    description:
      "[PENDING CONFIRMATION: Non-corrosive claim to be confirmed against final formulation and label before publishing.]",
    icon: "leaf" as const,
    pendingConfirmation: true,
  },
];

export const suitableApplications = [
  { title: "Homes & Villas", icon: "home" as const },
  { title: "Farmhouses", icon: "trees" as const },
  { title: "Housing Societies", icon: "building-2" as const },
  { title: "Hotels & Restaurants", icon: "utensils" as const },
  { title: "Schools & Institutions", icon: "school" as const },
  { title: "Commercial Premises", icon: "briefcase" as const },
  // Editable list — remove any application that is not supported by the final product approval.
];

export const comparison = {
  heading: "Reactive Fixes vs. Regular Maintenance",
  columns: {
    reactive: {
      title: "Reactive Septic Problems",
      points: [
        "Issues are noticed only after odour, slow drains or overflow appear",
        "Emergency pumping or repairs arranged under pressure",
        "Higher risk of disruption to the household or property",
        "No ongoing support for the tank's biological balance",
      ],
    },
    maintenance: {
      title: "Regular Septic Sure Maintenance",
      points: [
        "Supports the septic system's biological activity on an ongoing basis",
        "Fits into a routine household maintenance schedule",
        "Intended to help manage odour and sludge over time",
        "Complements, rather than replaces, professional servicing",
      ],
    },
  },
};

export const trustIndicators = [
  { title: "Made in India", description: "Manufactured for the Indian household-care market.", icon: "map-pin" as const },
  { title: "Clear Usage Instructions", description: "Simple mix, pour, flush steps printed on every pack.", icon: "book-open" as const },
  { title: "Customer Support", description: "Reach our team for questions before or after purchase.", icon: "headset" as const },
  { title: "Secure Checkout", description: "Payment processing designed around trusted, secure gateways.", icon: "lock" as const },
  { title: "Transparent Product Information", description: "Formulation, dosage and usage details available on-pack and online.", icon: "file-check" as const },
];

// Verified customer reviews are hidden until real, collected reviews are available.
export const reviews: { author: string; rating: number; text: string; date: string }[] = [];

export const faqs = [
  {
    question: "What is Septic Sure?",
    answer:
      "Septic Sure is a bacteria-and-enzyme-based powder designed for regular septic-system maintenance. It helps break down organic waste, reduce sludge buildup, control foul odour and help prevent overflow.",
  },
  {
    question: "How does it work?",
    answer:
      "The powder introduces beneficial bacteria and enzymes into your septic tank, which work to support the natural biological breakdown of organic waste already present in a functioning system.",
  },
  {
    question: "Is it a chemical drain opener?",
    answer:
      "No. Septic Sure is a biological maintenance product, not a chemical drain-clearing agent. It is intended for ongoing septic-system care rather than clearing physical blockages.",
  },
  {
    question: "How often should it be used?",
    answer:
      "[PENDING MANUFACTURER CONFIRMATION: Recommended usage frequency will be published here once confirmed — always follow the instructions printed on the product label.]",
  },
  {
    question: "How much should I use?",
    answer:
      "[PENDING MANUFACTURER CONFIRMATION: Dosage will be published here once confirmed — always follow the instructions printed on the product label.]",
  },
  {
    question: "Can it replace septic-tank pumping?",
    answer:
      "No. Septic Sure supports regular biological maintenance but does not replace professional pumping or servicing where that is needed. Please consult a qualified professional for pumping schedules.",
  },
  {
    question: "Can it be used with ordinary household cleaners?",
    answer:
      "[PENDING MANUFACTURER CONFIRMATION: Compatibility with common household cleaning products will be confirmed and published here.]",
  },
  {
    question: "Is it suitable for all septic tanks?",
    answer:
      "[PENDING MANUFACTURER CONFIRMATION: Suitability across different tank types and sizes will be confirmed and published here.]",
  },
  {
    question: "How should the pouch be stored?",
    answer: "Store in a cool, dry place and keep the pouch sealed after use.",
  },
  {
    question: "What should I do if my septic tank is already overflowing?",
    answer:
      "An active overflow should be assessed by a qualified septic service professional as soon as possible. Septic Sure is designed for regular maintenance and is not intended as an emergency response to an active overflow.",
  },
];

export const paymentMethods = {
  razorpay: {
    enabled: false, // set to true once NEXT_PUBLIC_RAZORPAY_KEY_ID and server-side secret are configured
    label: "UPI / Cards / Net Banking (via Razorpay)",
  },
  cod: {
    enabled: true, // VERIFY BEFORE LAUNCH: confirm COD availability and any COD charges
    label: "Cash on Delivery",
    note: "[VERIFY BEFORE LAUNCH: COD availability, charges and eligible pin codes]",
  },
  whatsappOrder: {
    enabled: true,
    label: "Order via WhatsApp",
  },
  amazon: {
    enabled: false, // set to true and add a real URL once the storefront listing is live
    label: "Buy on Amazon",
    url: "[VERIFY BEFORE LAUNCH: Amazon listing URL]",
  },
};

export const shippingInfo = {
  estimate: "[VERIFY BEFORE LAUNCH: e.g. Dispatched within X business days, delivered in X–X business days]",
  charges: "[VERIFY BEFORE LAUNCH: Shipping charges or free-shipping threshold]",
  returnWindow: "[VERIFY BEFORE LAUNCH: Return/replacement window in days]",
};

export const seoDefaults = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.septicsure.example", // VERIFY BEFORE LAUNCH: set NEXT_PUBLIC_SITE_URL
  defaultTitle: "Septic Sure — Bio-Active Septic Tank Treatment Powder",
  titleTemplate: "%s | Septic Sure",
  defaultDescription:
    "Septic Sure is a bacteria-and-enzyme septic tank treatment powder that helps reduce sludge, controls foul odour and helps prevent overflow. For homes, farmhouses, societies, hotels and institutions across India.",
  keywords: [
    "septic tank cleaning powder",
    "septic tank treatment powder",
    "septic tank bacteria powder",
    "septic tank odour control",
    "biological septic tank treatment",
    "septic tank maintenance India",
  ],
  twitterHandle: "[VERIFY BEFORE LAUNCH: @handle]",
};

export const socialLinks = {
  instagram: "[VERIFY BEFORE LAUNCH: Instagram URL]",
  facebook: "[VERIFY BEFORE LAUNCH: Facebook URL]",
  youtube: "[VERIFY BEFORE LAUNCH: YouTube URL]",
  linkedin: "[VERIFY BEFORE LAUNCH: LinkedIn URL]",
};

export const announcementBar = {
  message: "Bio-active care for healthier septic systems",
  ctaLabel: "Chat on WhatsApp",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Benefits", href: "/#benefits" },
  { label: "How to Use", href: "/#how-to-use" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const footerLinks = {
  company: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Benefits", href: "/#benefits" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Cancellation & Refund Policy", href: "/cancellation-and-refund-policy" },
    { label: "Product Disclaimer", href: "/disclaimer" },
  ],
};
