export const SERVICES: { title: string; body: string; proof: string }[] = [
  {
    title: "Business websites and web apps",
    body: "Marketing sites, booking and inquiry flows, dashboards and internal tools. Fast on phones, accessible, and set up properly for search.",
    proof: "Shroti Host's website, and the concept sites on this page",
  },
  {
    title: "WHMCS modules and integrations",
    body: "Custom modules, hooks, payment gateways and client-area themes for hosting companies.",
    proof: "Five modules on the Shroti Host store",
  },
  {
    title: "WordPress and WooCommerce plugins",
    body: "Plugins built on WordPress and WooCommerce hooks: notifications, order flows and integrations with the services you already use.",
    proof: "WhatsApp notifications plugin, open source",
  },
  {
    title: "Payment and WhatsApp integrations",
    body: "UPI, card and crypto payments that are confirmed automatically, and WhatsApp messages for invoices, orders and support.",
    proof: "UPI QR Auto-Confirm, Crypto Pay, WhatsApp Manager",
  },
  {
    title: "Automation and AI agents",
    body: "Agents that work with your real tools, where a person approves anything that touches money, customers or data.",
    proof: "The AI operations console that runs Shroti Host",
  },
];

export const PROCESS: { step: string; body: string }[] = [
  {
    step: "Scope",
    body: "We agree in writing on what is being built, what done looks like and what is out of scope, before any work starts.",
  },
  {
    step: "Build",
    body: "I build in small pieces and share a private preview link, so you see the work as it comes together.",
  },
  {
    step: "Review",
    body: "You test it with your own content and devices. I fix what you find, and check speed, accessibility and every form and payment.",
  },
  {
    step: "Launch",
    body: "I deploy it, connect your domain and confirm that every page, form and payment works in production.",
  },
  {
    step: "Support",
    body: "After launch I fix bugs and help with changes. We agree the terms for ongoing support while scoping.",
  },
];

export const PROJECT_TYPES = [
  "Business website or web app",
  "WHMCS module or integration",
  "WordPress or WooCommerce plugin",
  "Payment or WhatsApp integration",
  "Automation or AI agent",
  "Something else",
] as const;
