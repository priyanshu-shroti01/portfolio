import type { Project } from "../types";

export const PRODUCTS: Project[] = [
  {
    slug: "shroti-host",
    name: "Shroti Host",
    category: "products",
    status: "Live · a business I built and run · code private",
    tagline:
      "A web hosting and domains business I built and run end to end: the website, the store, the billing portal, payments, licensing and support.",
    audience: "Indian businesses buying hosting and domains, and hosting companies buying WHMCS modules from the store.",
    overview: [
      "Shroti Host is a hosting and domains business, and every piece of software it runs on is mine: the Next.js website and module store, the WHMCS billing portal with its own theme, the payment gateways, the license server behind the store, the WhatsApp tooling and the AI operations console that works its tickets.",
      "This page is about the website. The other parts have their own pages, linked below.",
    ],
    how: [
      "Plans, store products, services and posts live in typed data modules. The pages, the sitemap, robots.txt, llms.txt, Markdown copies of key pages and the RSS feed are all generated from that same data.",
      "Buy buttons hand off to the WHMCS portal's cart. Product spec pages under /specs are static HTML with a Markdown twin, served directly by the web server.",
      "The site runs as a standalone Next.js server and deploys blue/green: a smoke test checks the key routes before the new build takes traffic, with a rollback ready.",
    ],
    diagram: {
      title: "One source of truth",
      caption: "Every machine-readable surface is generated from the same data as the pages, so they can't disagree.",
      layers: [
        {
          label: "Typed data",
          nodes: [{ name: "Plans" }, { name: "Store products" }, { name: "Services" }, { name: "Posts" }],
          arrow: "build",
        },
        {
          label: "Generated",
          nodes: [
            { name: "Pages + JSON-LD", tone: "accent" },
            { name: "sitemap.xml", detail: "real last-changed dates" },
            { name: "llms.txt", detail: "noindex pages left out" },
            { name: "Markdown twins", detail: "/md/*, noindex" },
          ],
          arrow: "smoke test, then blue/green switch",
        },
        { label: "Live", nodes: [{ name: "shrotihost.in" }, { name: "Cart → WHMCS portal", tone: "muted" }] },
      ],
    },
    decisions: [
      {
        title: "llms.txt is generated, not written by hand",
        body: "The old hand-written file named plans that no longer existed. Now it's built from the same data as the pages, and pages marked noindex are kept out of it on purpose.",
      },
      {
        title: "SEO mistakes fail the build",
        body: "Each defect found in a site-wide SEO audit became a test: plan names, the refund window, brand spelling, noindex pages leaking into the sitemap or llms.txt. If one comes back, the build stops.",
      },
      {
        title: "Old URLs go where their visitors meant to go",
        body: "Search data showed old WordPress URLs still ranking while they returned 404. Each one now redirects permanently to the page that serves the same intent, not to the home page.",
      },
      {
        title: "Honest sitemap dates",
        body: "lastModified comes from when each section's copy last changed, not from the build time, and is left out when there's no real date. A sitemap that says everything changed today teaches crawlers to ignore it.",
      },
      {
        title: "One module for structured data",
        body: "Organization, WebSite and Person share stable ids across every page. A store product emits Product and Offer data only when it is actually on sale.",
      },
      {
        title: "A deploy that would deindex the site can't go live",
        body: "The smoke test fails if the sitemap shrinks below a floor, so a build that silently drops pages never takes traffic.",
      },
    ],
    media: [
      {
        kind: "image",
        src: "/work/shrotihost-home.webp",
        width: 1600,
        height: 956,
        alt: "The Shroti Host home page: the headline \"Web hosting in India: your website, our infrastructure\" next to an illustrated server rack with compute, storage and network layers.",
        frame: "shrotihost.in",
      },
      {
        kind: "image",
        src: "/work/shrotihost-llms.webp",
        width: 1200,
        height: 420,
        alt: "The start of shrotihost.in/llms.txt: a plain-text summary of the business, a link to the founder page and to llms-full.txt, and the first pricing facts.",
        frame: "shrotihost.in/llms.txt",
        caption: "llms.txt, generated from the same data as the pages.",
      },
      {
        kind: "image",
        src: "/work/shrotihost-store.webp",
        width: 1600,
        height: 484,
        alt: "Three module cards from the Shroti Host store: WhatsApp Manager with an invoice reminder message, Social Proof Premium with a purchase popup, and Smart Gateway Fees and Allocator with per-method fees.",
        frame: "shrotihost.in/store",
        caption: "The module store, where the WHMCS modules are sold and licensed.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "three.js", "Vitest", "WHMCS", "Linux"],
    links: [
      { label: "shrotihost.in", href: "https://shrotihost.in" },
      { label: "Module store", href: "https://shrotihost.in/store" },
      { label: "llms.txt", href: "https://shrotihost.in/llms.txt" },
      { label: "A product spec page", href: "https://shrotihost.in/specs/woocommerce-whatsapp/" },
      { label: "Founder page", href: "https://shrotihost.in/about/priyanshu-shroti" },
    ],
    code: "Code is private. Everything described here can be checked on the live site.",
    caseStudies: ["forged-payment-callback", "payment-currency-mismatch", "whois-hang-php-workers", "registrar-module-slow-pages"],
    related: ["shroti-whmcs-theme", "license-server", "ai-operations-console", "whatsapp-manager"],
    featured: true,
    schemaType: "WebSite",
  },
  {
    slug: "shroti-whmcs-theme",
    name: "Shroti client-area theme",
    category: "products",
    alsoIn: ["whmcs"],
    status: "Live on the Shroti Host portal · code private",
    tagline:
      "A custom WHMCS client area and order form with three.js scenes that can never break the page, one light/dark choice shared with the website, and a redesigned invoice PDF.",
    audience: "Shroti Host's customers: everyone who signs in, pays an invoice or orders a service.",
    overview: [
      "WHMCS runs the billing, but its default client area looks like every other host's. This theme covers sign-in, the dashboard, services, invoices, the cart and checkout, the invoice PDF and the email templates, so the portal feels like the same product as the website.",
    ],
    how: [
      "The source is built with esbuild into two child themes: one of WHMCS's default client area, one of its standard cart. Any page the theme doesn't change falls back to the parent.",
      "The main script lazy-loads the three.js bundle only when a scene is about to scroll into view.",
      "The website and the portal share one cookie for light or dark mode, applied by an inline script before first paint.",
    ],
    decisions: [
      {
        title: "Child themes, not forks",
        body: "Every WHMCS route keeps working and checkout logic stays in the parent theme, so WHMCS updates don't turn into merge work.",
      },
      {
        title: "3D that can't break the page",
        body: "One renderer owns every scene. It pauses off screen and in hidden tabs, recolors when the theme changes, drops to 1x pixel ratio on a slow GPU and then removes itself, and on a lost WebGL context leaves the static grid underneath. With reduced motion, Save-Data or no WebGL it never loads at all.",
      },
      {
        title: "One theme choice across two apps",
        body: "The light/dark cookie is scoped to the parent domain, falls back to localStorage and defaults to the system setting, so switching on the website carries over to the portal without a flash.",
      },
      {
        title: "Cache busting by content",
        body: "WHMCS's asset version never changed on a theme deploy and assets were cached for 30 days. The build now writes a hash of the bundles into the template, so a deploy reaches every browser at once.",
      },
      {
        title: "A cPanel sign-in that opens instantly",
        body: "Single sign-on needs a server round trip, and opening the tab afterwards looked dead and tripped Safari's popup blocker. The tab now opens inside the click with an \"Opening cPanel\" screen, then follows the link when it arrives.",
      },
      {
        title: "Email templates with a linter and a rollback",
        body: "A script checks every redesigned email against the original and against the merge fields allowed for that email type. Applying them backs up every value first.",
      },
    ],
    media: [
      {
        kind: "image",
        src: "/work/portal-login.webp",
        width: 1440,
        height: 900,
        alt: "The Shroti Host portal sign-in page in the dark theme: a three.js wireframe of stacked server layers above the line \"Hosting that stays fast, priced to stay fair\", beside the email and password form with WhatsApp, Facebook and Google sign-in.",
        frame: "portal.shrotihost.in/login.php",
        caption: "The public sign-in page in the dark theme, with its three.js scene. Signed-in pages hold customer data, so they aren't shown.",
      },
    ],
    stack: ["Smarty", "JavaScript", "CSS", "three.js", "esbuild", "WHMCS", "TCPDF", "Playwright"],
    links: [{ label: "Portal sign-in page", href: "https://portal.shrotihost.in/login.php" }],
    code: "Code is private. The public sign-in and landing pages show the theme.",
    related: ["shroti-host", "whmcs-on-php-8-3"],
    schemaType: "CreativeWork",
  },
  {
    slug: "license-server",
    name: "License server",
    category: "products",
    alsoIn: ["whmcs"],
    status: "In production · serves the store's modules · code private",
    tagline:
      "Signed entitlements for the WHMCS modules sold on the store: Ed25519 tokens bound to one install, a client that fails safe, and an order flow from checkout to activation.",
    audience: "Hosting companies that buy a module, and me, running the store.",
    overview: [
      "Every module on the Shroti Host store is licensed per installation. The license server issues the licenses, tells each install what it's entitled to, and serves signed updates.",
      "I rebuilt it because the first design trusted unsigned JSON: an install could forge its own cached answer, or point the check at a local server that always said yes.",
    ],
    how: [
      "A buyer checks out on the portal. A WHMCS server module creates the license through the server's admin API, and a hook emails the key.",
      "The module, inside the buyer's own WHMCS, activates with the key and gets back a signed token. After that it sends a daily heartbeat, checks a signed update manifest and downloads releases through one-time links.",
      "A sync hook applies WHMCS lifecycle changes (suspend, terminate, renew) to the license, and a daily job reconciles the two.",
    ],
    diagram: {
      title: "From checkout to an activated module",
      caption: "Signing happens only on the server; installs hold public keys and can verify but never mint a token.",
      layers: [
        { nodes: [{ name: "Store page" }, { name: "Portal checkout", detail: "WHMCS" }], arrow: "order accepted" },
        {
          nodes: [
            { name: "License module", detail: "WHMCS server module" },
            { name: "Key email", detail: "mailer hook" },
            { name: "Lifecycle sync", detail: "suspend, renew, terminate" },
          ],
          arrow: "HMAC-signed admin API",
        },
        { nodes: [{ name: "License server", detail: "Ed25519 signer · Postgres · operator console", tone: "accent" }], arrow: "activate · heartbeat · signed updates" },
        { nodes: [{ name: "Buyer's WHMCS", detail: "module + bundled client, public keys only" }] },
      ],
    },
    decisions: [
      {
        title: "Asymmetric signatures",
        body: "Entitlements are compact JWS tokens signed with Ed25519, with a key id in the header. Modules carry only public keys, so a cracked install can verify a token but never make one.",
      },
      {
        title: "Planned key rotation",
        body: "The private key is reached only through a signer interface, so it can move to a key service without other changes. A public endpoint lists trusted keys by id, and the next public key ships inside modules before the signing key switches.",
      },
      {
        title: "Fail safe for paying customers",
        body: "Only a validly signed negative answer can reduce what an install does. Timeouts, server errors and unsigned errors never do: tokens last a week, with two more weeks of offline grace. Activation is the one call that fails closed.",
      },
      {
        title: "Tokens bound to one install",
        body: "Each token names the domain, install directory and instance it was issued to, and the product as its audience, so copying it to another server gets nothing.",
      },
      {
        title: "Requests that can't be replayed",
        body: "Install requests carry a bearer token plus an HMAC over timestamp, nonce, method, path and body hash, within a five-minute window and with single-use nonces.",
      },
      {
        title: "No plaintext license keys",
        body: "The server stores only a hash of each normalized key.",
      },
      {
        title: "One client, generated per module",
        body: "A build script emits the PHP client into each module under its own namespace, and a cross-check proves the Node signer and the PHP verifier agree.",
      },
      {
        title: "A console that can't do everything",
        body: "The operator console can suspend, reissue, revoke an activation and publish or withdraw a release. Creating licenses and rotating keys stay in WHMCS and deployment config, and WHMCS re-applies status on sync.",
      },
    ],
    media: [],
    stack: ["TypeScript", "Next.js route handlers", "Node.js", "PostgreSQL", "PHP", "libsodium", "WHMCS"],
    links: [{ label: "Modules it licenses", href: "https://shrotihost.in/store" }],
    code: "Code is private, and the operator console isn't public, so this page has a diagram instead of screenshots.",
    related: ["shroti-host", "whatsapp-manager", "crypto-pay"],
    featured: true,
    schemaType: "SoftwareApplication",
  },
  {
    slug: "washroti",
    name: "WAShroti",
    category: "products",
    status: "In alpha · not launched · code private",
    tagline:
      "A WhatsApp messaging and automation platform I'm rebuilding from scratch as my own product: workspaces, numbers, campaigns, flows, signed webhooks and a provisioning API.",
    audience: "Small businesses that send WhatsApp messages (order updates, one-time codes, campaigns), and hosting companies that resell it through WHMCS.",
    overview: [
      "WAShroti is a multi-tenant WhatsApp platform: teams in workspaces, linked numbers, templates, campaigns, a shared inbox, automation flows, an API with signed webhooks, and a provisioning API that the WHMCS module uses to sell it.",
      "The service running today is an older app on a third-party codebase. I'm replacing it with a rebuild I own end to end. The rebuild is in alpha: it has passed its security gate and a soak test, it is not launched, and no real number has been linked to it yet.",
    ],
    how: [
      "A Next.js web app talks to a Fastify API backed by PostgreSQL. The API and the workers share no memory: they coordinate through table rows and PostgreSQL notifications.",
      "A session worker holds the WhatsApp connections (linked by QR code or pairing code). It is the only process with the key to the session credentials, and the only one allowed to read them.",
      "A jobs worker runs campaigns, flows, inbound processing, webhook delivery, email and retention from a PostgreSQL-backed queue.",
      "Sending: producers insert messages as queued rows. One sender is the only code that talks to WhatsApp, and before each message it asks a pure pacing module whether that message may go now.",
      "Delivery receipts move a message forward through sent, delivered and read, never backwards, and each change goes out as a signed webhook.",
      "A compatibility layer serves the old API paths byte for byte, including old error strings, because live integrations parse them.",
    ],
    diagram: {
      title: "Architecture",
      caption: "Isolation is enforced by the database, not only by the app; only the session worker can touch WhatsApp credentials.",
      layers: [
        {
          label: "Clients",
          nodes: [{ name: "Web app", detail: "Next.js" }, { name: "Public API", detail: "API keys" }, { name: "WHMCS module", detail: "provisioning API, HMAC" }],
          arrow: "HTTPS",
        },
        { label: "API", nodes: [{ name: "Fastify API", detail: "sets the workspace per transaction" }], arrow: "rows + LISTEN/NOTIFY" },
        {
          label: "Data",
          nodes: [{ name: "PostgreSQL", detail: "row-level security on every tenant table · a role per process", tone: "accent" }],
          arrow: "queued work",
        },
        {
          label: "Workers",
          nodes: [
            { name: "Session worker", detail: "WhatsApp connections · lease per number · pacing" },
            { name: "Jobs worker", detail: "campaigns · flows · signed webhooks · retention" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: "Tenant isolation in the database",
        body: "Every tenant table has forced row-level security keyed to the workspace set for that transaction, each process connects with its own role, and a cross-tenant test runs against every route.",
      },
      {
        title: "One owner per WhatsApp session",
        body: "The old app flapped between connected and disconnected because two processes fought over a session. Now a worker claims a number with a row-locked lease and an epoch, and every write is fenced: a worker that lost its lease writes nothing. Public status waits a moment before showing \"reconnecting\".",
      },
      {
        title: "Safety limits in one pure module",
        body: "Per-number pace with random gaps, daily caps, a warm-up ramp for new numbers, quiet hours for marketing (movable but never off, and one-time codes are never held) and opt-out. After a takeover, the pace is re-seeded from what the number already sent.",
      },
      {
        title: "Webhooks receivers can trust",
        body: "HMAC-SHA256 over timestamp and body, a stable delivery id and a sequence number per message, both signatures for a day after a secret rotates, retries with growing delays for about a day, and a failed delivery holds back later statuses of the same message so they arrive in order.",
      },
      {
        title: "No server-side request forgery",
        body: "Every outbound call from webhooks and flows goes through one guarded fetch: HTTPS only, the resolved address checked and pinned, no redirects, private addresses refused. A lint rule forbids plain fetch.",
      },
      {
        title: "Secrets bound to where they live",
        body: "Secrets are encrypted with AES-256-GCM, with the table, column, workspace and row as associated data, so a ciphertext copied anywhere else won't decrypt. Keys are versioned for rotation.",
      },
    ],
    sections: [
      {
        title: "Security gate",
        body: [
          "Before alpha, the rebuild went through a threat model and two rounds of penetration and safety review against a development instance, in the style of OWASP ASVS level 2 and the API Top 10. Every finding was fixed with a regression test.",
          "The classes of issue found and fixed: secrets kept in a replay cache, sensitive actions allowed without a verified email or a recent password check, gaps in the request-forgery filter, unsafe production defaults when a setting was missing, long-lived streams that didn't re-check permissions, role-scoping gaps, malformed input causing server errors, spreadsheet formula injection, a billing logic flaw, free-trial reuse and replayable signed requests. A fuzz test of incoming WhatsApp events found more crash bugs, also fixed.",
        ],
      },
      {
        title: "Soak test",
        body: [
          "A long run on the built-in simulator across several workspaces and numbers, with faults injected on purpose: workers killed, database connections cut, webhook receivers failing. Every message was checked for delivery confirmation on the final run.",
          "It found real defects (pace exceeded after a takeover, webhooks out of order after a failure, a process exiting on a cut database connection), each fixed with a test. A soak on real numbers is written and waits for dedicated test numbers.",
        ],
      },
    ],
    media: [
      {
        kind: "image",
        src: "/work/washroti-flow-builder.webp",
        width: 1440,
        height: 900,
        alt: "The WAShroti flow builder for a sample business: a welcome flow that greets first-time contacts, then a numbered menu branching to a weekly menu template, an order-number question and a hand-off to a person, with the step editor open on the right.",
        frame: "WAShroti · alpha",
        caption: "The flow builder at the design gate, with a fictional business and sample data.",
      },
    ],
    stack: ["TypeScript", "Node.js", "Next.js", "React", "Fastify", "PostgreSQL", "Kysely", "pg-boss", "Zod", "Vitest", "fast-check"],
    links: [],
    code: "Code is private, and the rebuild isn't public yet. The screenshot is from the design gate, with sample data.",
    caseStudies: ["webhook-remote-code-execution"],
    related: ["washroti-whmcs-module", "whatsapp-manager", "wordpress-whatsapp"],
    featured: true,
    schemaType: "SoftwareApplication",
  },
  {
    slug: "washroti-whmcs-module",
    name: "WHMCS module for WAShroti",
    category: "products",
    alsoIn: ["whmcs"],
    status: "In use on the Shroti Host portal · code private",
    tagline:
      "A WHMCS provisioning module that sells WAShroti WhatsApp API service from a hosting portal: create, suspend, terminate, and link a number from the client area.",
    audience: "Hosting companies that sell WhatsApp API service, and their customers.",
    overview: [
      "When a customer orders WhatsApp API service on the portal, this module creates the account on WAShroti, keeps it in step with billing, and gives the customer a panel in the client area to link a number and manage devices and apps.",
    ],
    how: [
      "WHMCS's lifecycle actions (create, suspend, unsuspend, terminate, change package, test connection) and an admin sync button go through a service manager to an API client that calls the provisioning API.",
      "The client-area panel links a number by QR code or pairing code, polls the connection status, and manages devices, apps and extra-slot invoices.",
      "WAShroti calls back with signed connection-status webhooks.",
    ],
    decisions: [
      {
        title: "Signed requests both ways",
        body: "Calls to the provisioning API are HMAC-SHA256 signed over timestamp, method, path and body. Incoming webhooks are checked within a five-minute window with a constant-time compare.",
      },
      {
        title: "Retry only what's safe to repeat",
        body: "Reads are retried with backoff. Creates, changes and deletes never are, so a network blip can't provision a service twice.",
      },
      {
        title: "Fixing a polling storm",
        body: "The QR panel's polling could chain requests that doubled every round. It now fetches only when the mode changes, keeps one request in flight and backs off while there's no QR.",
      },
      {
        title: "Compatible with the rebuild",
        body: "WAShroti's rebuild accepts this module unchanged, so customers can move over without touching the portal. A drop-in update that adds single-use nonces to every request is written and waiting.",
      },
      {
        title: "Deploys that can't ship drafts",
        body: "The deploy script lints for PHP 8.3, backs up the live folder and deploys only committed code.",
      },
    ],
    media: [],
    stack: ["PHP", "WHMCS", "Smarty", "cURL"],
    links: [],
    code: "Code is private.",
    related: ["washroti", "whatsapp-manager"],
    schemaType: "SoftwareApplication",
  },
];
