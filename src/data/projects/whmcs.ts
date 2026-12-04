import type { Project } from "../types";

const SHARED_LICENSING =
  "Licensed per installation by my license server: the module trusts only an Ed25519-signed entitlement, checked against a public key inside the module, and a network error never counts as a license failure.";

export const WHMCS_MODULES: Project[] = [
  {
    slug: "whatsapp-manager",
    name: "WhatsApp Manager",
    category: "whmcs",
    status: "On sale on the Shroti Host store · code private",
    tagline:
      "WHMCS notifications on WhatsApp: invoices with the PDF attached, payments, tickets, services, login alerts, phone verification and campaigns, without double sends or spam.",
    audience: "Hosting companies whose customers ignore email but read WhatsApp.",
    overview: [
      "Billing email goes unread. WhatsApp Manager sends the same WHMCS events on WhatsApp instead: the invoice with its PDF, the payment receipt, the ticket reply, the login alert, and a verified phone number before a new order is provisioned.",
      "It's the module Shroti Host's own billing runs on, packaged for other hosts.",
    ],
    how: [
      "WHMCS hooks for email, order, ticket and login events fill one template per event with merge fields and put the message in a queue table.",
      "The module's own cron sends the queue every minute through WAShroti, and a delivery-status webhook updates the log.",
      "Invoice PDFs sit in private storage behind a signed link.",
      "An admin console shows the log and queue, templates, number health and a setup wizard.",
    ],
    diagram: {
      title: "From a WHMCS event to a delivered message",
      caption: "Every message passes the same queue, so duplicates, expiry and outages are handled in one place.",
      layers: [
        { nodes: [{ name: "WHMCS events", detail: "invoice · payment · ticket · login · order" }], arrow: "one template per event" },
        { nodes: [{ name: "Queue table", detail: "dedupe key · expiry by type", tone: "accent" }, { name: "Safeguards", detail: "opt-out · first-contact budget · warm-up" }], arrow: "module cron, every minute" },
        { nodes: [{ name: "WAShroti", detail: "linked number" }, { name: "Signed PDF link", detail: "expires in 48 h" }], arrow: "delivery status webhook" },
        { nodes: [{ name: "Message log" }] },
      ],
    },
    decisions: [
      {
        title: "A message goes out once",
        body: "Each message carries a dedupe key with a five-minute window. Retries reuse the same request id so the gateway can drop repeats, and are capped. A unique index stops one event fanning out to two templates, and invoice PDFs are de-duplicated by the document, not by its random signed URL.",
      },
      {
        title: "Login alerts that don't become spam",
        body: "At most one login notice per person per address every six hours, plus a short burst guard.",
      },
      {
        title: "Opt-in before reach",
        body: "Campaigns skip customers who opted out of marketing, there is a do-not-message list, a daily budget for numbers never messaged before, and a newly linked number warms up over two weeks. One-time codes are exempt.",
      },
      {
        title: "An outage switch that loses nothing",
        body: "If the gateway stays unhealthy for ten minutes, sending, verification, order holds and WhatsApp login pause, with one alert. Five healthy minutes and it resumes by itself. Queued messages wait; none are burned to failed.",
      },
      {
        title: "Stale messages are dropped",
        body: "Each kind has a lifetime (codes ten minutes, tickets two hours, most others a day), re-checked right before sending, so a customer never gets an \"unpaid\" notice for an invoice they already paid.",
      },
      {
        title: "Verification never strands a paid order",
        body: "New orders wait at provisioning until the phone is verified, and the held welcome email is re-sent on release. If verification is unavailable, cron releases every hold.",
      },
    ],
    sections: [{ title: "Licensing", body: [SHARED_LICENSING] }],
    media: [
      {
        kind: "image",
        src: "/work/store-whatsapp-manager.webp",
        width: 1600,
        height: 738,
        alt: "WhatsApp Manager's gateway failsafe settings: status active and healthy, last probe and last outage, an outage switch set to automatic, pause after 10 unhealthy minutes, resume after 5 healthy minutes, and time limits per message type such as 10 minutes for codes and 120 minutes for ticket notices.",
        frame: "WHMCS admin · WhatsApp Manager",
        caption: "The outage switch and message time limits, from the store page's demo gallery.",
      },
    ],
    stack: ["PHP", "WHMCS", "MySQL", "ionCube"],
    links: [{ label: "Store page", href: "https://shrotihost.in/store/whmcs-whatsapp-manager" }],
    code: "Code is private. Sold as an encoded release on the store.",
    caseStudies: ["wrong-customer-identity"],
    related: ["washroti", "washroti-whmcs-module", "license-server"],
    featured: true,
    schemaType: "SoftwareApplication",
  },
  {
    slug: "smart-gateway-fees",
    name: "Smart Gateway Fees and Allocator",
    category: "whmcs",
    status: "On sale on the Shroti Host store · code private",
    tagline:
      "A fee or discount per payment method, and control over which methods each customer sees, by country, currency, client group, order value and product, with no template edits.",
    audience: "Hosting companies that want to pass on card fees, reward cheaper payment methods, or hide a gateway from customers it doesn't suit.",
    overview: [
      "Payment methods cost different amounts and suit different customers. This module adds a fee or discount line for the method a customer picks, and decides which methods they can pick at all.",
    ],
    how: [
      "Hooks on invoice creation, checkout, gateway change, total updates and payment feed a rule engine, which writes one fee line plus a snapshot of the decision.",
      "The cart shows the fee before payment.",
      "Admins get a simulator that runs the real engine without touching invoices, and a log of every decision.",
    ],
    decisions: [
      {
        title: "Fees follow what the gateway collects",
        body: "An invoice paid fully from credit gets no fee. Part-paid from credit, the fee applies only to the share the gateway actually collects.",
      },
      {
        title: "Working with WHMCS 9's immutable invoices",
        body: "WHMCS 9 won't recalculate a published invoice, so the module recomputes totals with WHMCS's own tax arithmetic: inclusive and exclusive tax, compound second-level tax and per-line tax.",
      },
      {
        title: "Allocation can't be bypassed",
        body: "A hidden gateway posted by hand is switched back to an allowed one, and changing an invoice's gateway needs the invoice owner and the session's CSRF token. This closed a live bug where a guest could change the gateway on any unpaid invoice.",
      },
      {
        title: "Safe under concurrency",
        body: "Applying a fee fires the invoice hooks again, so it takes a row lock and guards against re-entry.",
      },
      {
        title: "Currency without guessing",
        body: "Amounts are entered in the default currency and converted at WHMCS's rates. A rule limited to one currency is never converted, and an unknown rate is never guessed.",
      },
      {
        title: "A ceiling on mistakes",
        body: "Percentages are bounded and no adjustment can exceed a set multiple of its base, so a mistyped decimal can't charge many times the invoice.",
      },
    ],
    sections: [{ title: "Licensing", body: [SHARED_LICENSING] }],
    media: [
      {
        kind: "image",
        src: "/work/store-smart-gateway-fees.webp",
        width: 1200,
        height: 747,
        alt: "A demo WHMCS checkout: a subtotal, a gateway fee line at 3 percent, the total due, and the payment methods Cards (India) selected, UPI QR Code, International cards and Bank transfer.",
        frame: "Demo checkout",
        caption: "The fee line a customer sees before paying, from the store page's demo gallery.",
      },
    ],
    stack: ["PHP", "WHMCS", "MySQL", "ionCube"],
    links: [{ label: "Store page", href: "https://shrotihost.in/store/whmcs-gateway-fees-allocator" }],
    code: "Code is private. Sold as an encoded release on the store.",
    caseStudies: ["payment-currency-mismatch"],
    related: ["upi-qr-auto-confirm", "crypto-pay", "license-server"],
    schemaType: "SoftwareApplication",
  },
  {
    slug: "upi-qr-auto-confirm",
    name: "UPI QR Auto-Confirm",
    category: "whmcs",
    status: "On sale on the Shroti Host store · code private",
    tagline:
      "A UPI QR for the exact invoice balance, payable from any UPI app and credited automatically, exactly once, after the host's own merchant account confirms it.",
    audience: "Indian hosting companies that otherwise match UPI payments to invoices by hand.",
    overview: [
      "UPI is how most Indian customers pay, but a plain UPI ID leaves the host matching payments to invoices by hand. This gateway shows a QR for the exact balance and credits the invoice itself once the payment is confirmed.",
    ],
    how: [
      "The invoice page opens a payment session with a unique reference, and the QR carries that reference in its transaction field.",
      "Three things watch for the payment: the browser polling, the merchant's callback, and a cron sweep that keeps checking for days.",
      "All three call the same reconcile step, which asks the merchant account's order-status API about that reference. The callback body is never trusted; it only triggers the lookup.",
    ],
    diagram: {
      title: "Three triggers, one decision",
      caption: "Whatever notices the payment first, the same reconcile step decides, and it can credit only once.",
      layers: [
        { nodes: [{ name: "Browser polling" }, { name: "Merchant callback", detail: "a hint, never proof" }, { name: "Cron sweep" }], arrow: "reconcile(reference)" },
        { nodes: [{ name: "Order-status lookup", detail: "same order id, merchant, INR, success", tone: "accent" }], arrow: "atomic claim" },
        { nodes: [{ name: "Credit once", detail: "unique transaction id" }, { name: "Admin review", detail: "anything doubtful" }] },
      ],
    },
    decisions: [
      {
        title: "Matched on proof",
        body: "The provider's answer must carry this session's order id (compared in constant time), the same merchant, rupees and a success status. Anything else credits nothing.",
      },
      {
        title: "Exactly once",
        body: "An atomic pending-to-processing flip is the lock, and the provider's transaction id sits under a unique index, so one payment can never settle two sessions. A claim that crashed mid-way is released after a few minutes and completes safely.",
      },
      {
        title: "Review, never guess",
        body: "A closed invoice, a changed currency, a missing amount, a payment far above the balance or a transaction already recorded elsewhere goes to an admin instead of being credited.",
      },
      {
        title: "Integer paise",
        body: "Money is counted in whole paise, never in floating point.",
      },
      {
        title: "A circuit breaker for the provider",
        body: "While the provider's API fails, checks back off exponentially, the sweep stops early and the admin gets one alert.",
      },
      {
        title: "A lapsed license never strands a payer",
        body: "The license gate blocks new checkouts only. The path that credits a payment has no license check, so a customer who already paid is always credited.",
      },
    ],
    sections: [{ title: "Licensing", body: [SHARED_LICENSING] }],
    media: [
      {
        kind: "image",
        src: "/work/store-upi-qr.webp",
        width: 1440,
        height: 900,
        alt: "A demo invoice after a UPI payment: a Payment complete dialog showing Invoice paid, three finished steps (payment made, crediting invoice, invoice paid), the time paid and the payment reference.",
        frame: "Demo invoice",
        caption: "What the customer sees once the payment is confirmed. Demo data; the bank reference is redacted.",
      },
    ],
    stack: ["PHP", "WHMCS", "MySQL", "ionCube"],
    links: [{ label: "Store page", href: "https://shrotihost.in/store/whmcs-upi-qr-auto-confirm" }],
    code: "Code is private. Sold as an encoded release on the store.",
    caseStudies: ["forged-payment-callback"],
    related: ["crypto-pay", "smart-gateway-fees", "license-server"],
    featured: true,
    schemaType: "SoftwareApplication",
  },
  {
    slug: "crypto-pay",
    name: "Crypto Pay",
    category: "whmcs",
    status: "On sale on the Shroti Host store · code private",
    tagline:
      "Invoices paid in USDT or Bitcoin straight to the host's own wallets, with no processor in between, and every payment verified on chain before it is credited.",
    audience: "Hosting companies with customers who pay in crypto, and who would rather not hand funds to a payment processor.",
    overview: [
      "Crypto Pay quotes an invoice in USDT (on Tron or Ethereum) or Bitcoin, shows the amount, address and QR, and credits the invoice only once the transfer is confirmed on chain.",
    ],
    how: [
      "The balance is converted and priced in the coin, and a unique exact amount is reserved for that network and address under a lock. That exact amount is how a payment is matched to its invoice.",
      "A cron scan and the checkout page read incoming transfers from public chain APIs, match the amount to a session, verify the transaction and count confirmations.",
      "A payment moves from watched to confirming to paid, or to review when something doesn't add up.",
    ],
    diagram: {
      title: "From quote to credit",
      caption: "Nothing is credited until the chain itself says the transfer happened and is final enough.",
      layers: [
        { nodes: [{ name: "Quote", detail: "price from two sources · exchange withdrawal fee added" }, { name: "Unique exact amount", detail: "reserved per address" }], arrow: "customer pays from any wallet" },
        { nodes: [{ name: "Chain scan", detail: "Tron · Ethereum · Bitcoin" }, { name: "Verify", detail: "fixed token contract · success · exact amount", tone: "accent" }], arrow: "confirmations reached" },
        { nodes: [{ name: "Credit", detail: "in the invoice's own currency" }, { name: "Review", detail: "late, partial or odd payments" }] },
      ],
    },
    decisions: [
      {
        title: "Token contracts fixed in code",
        body: "The USDT contracts are constants, not settings, so a look-alike token sent to the same address never counts.",
      },
      {
        title: "Only real transfers count",
        body: "On Tron, approval events are filtered out (an earlier version counted them as payments) and finality comes from the solidified chain. On Ethereum the transaction must have succeeded and must log exactly the expected amount to the right address.",
      },
      {
        title: "Confirmations per chain",
        body: "The admin sets the count, with floors per chain. A payment that's confirming never expires, and a dropped or replaced transaction goes back to being watched.",
      },
      {
        title: "Prices that can't jump",
        body: "Prices come from one source with a second as fallback, cached for a minute and never stale. A sudden large move needs the second source to agree, or quoting pauses.",
      },
      {
        title: "The fee the customer's exchange takes",
        body: "Most payers send from an exchange that deducts a withdrawal fee, so quotes add the live fee and the amount that arrives still matches. The fee list had grown past a response size cap and was silently falling back to defaults; it now has its own limit.",
      },
      {
        title: "Credit in the invoice's currency",
        body: "The invoice is credited in its own currency, never the converted one, and an unknown customer currency is refused rather than quoted as dollars.",
      },
    ],
    sections: [{ title: "Licensing", body: [SHARED_LICENSING] }],
    media: [
      {
        kind: "image",
        src: "/work/store-crypto-pay.webp",
        width: 1440,
        height: 900,
        alt: "A demo invoice with a Payment detected dialog: waiting for confirmations, 2 of 3 on the Tron network, with the steps quote created, transaction detected, confirmed and invoice credited, and the amount received in USDT.",
        frame: "Demo invoice",
        caption: "A USDT payment waiting for confirmations before the invoice is credited. Demo data; the transaction hash is redacted.",
      },
    ],
    stack: ["PHP", "WHMCS", "MySQL", "ionCube", "Tron", "Ethereum", "Bitcoin"],
    links: [{ label: "Store page", href: "https://shrotihost.in/store/whmcs-crypto-pay" }],
    code: "Code is private. Sold as an encoded release on the store.",
    caseStudies: ["payment-currency-mismatch"],
    related: ["upi-qr-auto-confirm", "smart-gateway-fees", "license-server"],
    featured: false,
    schemaType: "SoftwareApplication",
  },
  {
    slug: "social-proof",
    name: "Social Proof Premium",
    category: "whmcs",
    status: "On sale on the Shroti Host store · code private",
    tagline:
      "Small storefront popups of recent paid orders from the host's own WHMCS, re-checked right before they show, and never in the way of a payment.",
    audience: "Hosting companies that want new visitors to see that real people buy from them.",
    overview: [
      "A small popup on the storefront says that someone in a given country just bought a given plan. The data comes from the host's own WHMCS, and the module works hard to make sure it's true and never gets in the way.",
    ],
    how: [
      "A pool of recent orders is cached in one database row and rebuilt by cron, by admin changes, or by the first page view after it expires.",
      "The page gets about a kilobyte of data and one async script. The stylesheet loads only when the first popup shows.",
    ],
    decisions: [
      {
        title: "No stale or untrue proof",
        body: "Right before display, the orders are re-checked against WHMCS in one query, and cancelled, refunded or fraud orders are dropped. The age limit applies both when the pool is built and when it's served. Real orders only is the default; simulated orders are an explicit opt-in.",
      },
      {
        title: "Never in the way",
        body: "Checkout, invoice, card and 3-D Secure pages never show a popup. Reads have time limits, there are no network calls or file writes per page view, and a missing dependency means no popup, never a broken page.",
      },
      {
        title: "Privacy by default",
        body: "First names only, a country only if it's a valid code WHMCS knows, and no customer names cached in a web-served folder, which the old version did.",
      },
      {
        title: "Matching the theme without losing contrast",
        body: "\"Match my theme\" reads the storefront's colors in the browser and nudges the text toward WCAG AA contrast.",
      },
    ],
    sections: [{ title: "Licensing", body: [SHARED_LICENSING] }],
    media: [
      {
        kind: "image",
        src: "/work/store-social-proof.webp",
        width: 1280,
        height: 680,
        alt: "A demo hosting storefront with three plans, and a small popup in the corner: a first name from India ordered Starter Hosting, yesterday, verified order.",
        frame: "Demo storefront",
        caption: "A popup on a demo store, from the store page's demo gallery.",
      },
    ],
    stack: ["PHP", "WHMCS", "MySQL", "JavaScript", "ionCube"],
    links: [{ label: "Store page", href: "https://shrotihost.in/store/whmcs-social-proof" }],
    code: "Code is private. Sold as an encoded release on the store.",
    related: ["whatsapp-manager", "license-server"],
    schemaType: "SoftwareApplication",
  },
];
