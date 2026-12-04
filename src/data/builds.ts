/**
 * The builds. Every fact here comes from a public README or a public page the
 * visitor can open. No invented numbers: the only figures are ones the linked
 * source states.
 */

export type BuildLink = { label: string; href: string };

export type BuildMedia =
  | {
      kind: "image";
      src: string;
      width: number;
      height: number;
      alt: string;
      /** Address shown in the frame's title bar. */
      frame?: string;
      caption?: string;
    }
  | {
      kind: "loop";
      /** Animated WebP; `still` is shown when the visitor prefers reduced motion. */
      src: string;
      still: string;
      width: number;
      height: number;
      alt: string;
      caption?: string;
    };

export type Build = {
  id: string;
  name: string;
  status: string;
  summary: string;
  how: string[];
  judgment: { title: string; body: string };
  stack: string[];
  links: BuildLink[];
  media: BuildMedia[];
  /** Show the privilege-boundary diagram under the media. */
  privilegeDiagram?: boolean;
};

export const BUILDS: Build[] = [
  {
    id: "ops-console",
    name: "AI operations console",
    status: "In production · code private · public team page",
    summary:
      "AI employees in support, sales, marketing, finance and infrastructure work customer tickets, WhatsApp and email with real tools: WHMCS billing, WHM hosting diagnostics, DNS and SSL checks. An AI CEO plans and assigns the work, and reports to me.",
    how: [
      "Each employee can only call tools from a fixed catalog. Server actions go through a separate process that accepts a fixed list of commands, never free text.",
      "Charges and refunds, bulk messages, deletions and security changes wait for my approval on WhatsApp. The AI CEO decides the rest.",
      "Big plans go through a court-style review before they run: a prosecutor, a defense, jurors and a judge.",
      "Every step is audited. Deploys are blue/green behind a smoke gate, so a new build takes traffic only after its smoke tests pass.",
    ],
    judgment: {
      title: "Limit what the agent can do, not just what it says",
      body: "The risk in an AI agent is the action, not the sentence. So the model proposes, a fixed catalog decides what is possible, and a person signs off on anything that moves money, messages many customers or can't be undone.",
    },
    stack: ["Next.js", "TypeScript", "React", "Node.js", "SQLite"],
    links: [{ label: "Public team page", href: "https://agents.shrotihost.in/team" }],
    media: [
      {
        kind: "image",
        src: "/work/console-org.webp",
        width: 1600,
        height: 800,
        alt: "The console's public team page: an org chart with the founder at the top, an AI CEO below, and AI employees grouped into departments such as WHMCS, finance, infrastructure and security, each with a live status.",
        frame: "agents.shrotihost.in/team",
        caption: "The public team page shows the org chart and live states. Task details and customers stay inside the console.",
      },
    ],
  },
  {
    id: "video-studio",
    name: "Video Studio",
    status: "Source-available · runs on a Mac",
    summary:
      "A ₹0 AI video studio on a Mac. A product brief becomes a branded, narrated, fact-checked Short or Reel with real product footage, and a person approves before anything is published. No subscription, no API keys.",
    how: [
      "Templates own layout and animation. A local model (Ollama) may only write copy inside validated slots, and every number comes from facts verified on the brand's own website.",
      "QA runs on the finished file: decode, loudness, caption timing, measured audio and video offset, and OCR that reads every price back digit by digit.",
      "Approval is bound to a hash of the exact files. Publishing is a separate, confirmed step, and an upload is refused if the account doesn't belong to the video's brand.",
      "Voice (Kokoro), rendering (Remotion) and mixing (FFmpeg) all run locally and offline.",
    ],
    judgment: {
      title: "It made its own launch film",
      body: "The launch film went through the same pipeline and approval gates as any other video. Making it exposed pipeline bugs, such as QA passing its OCR checks when the OCR engine itself had failed. They are fixed, with tests.",
    },
    stack: ["Python", "TypeScript", "React", "Remotion", "FFmpeg", "Ollama", "Kokoro TTS"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/video-studio" },
      { label: "Launch film on LinkedIn", href: "https://lnkd.in/p/gTd-psxr" },
      { label: "A Short it made, on YouTube", href: "https://youtube.com/shorts/mGSbWJHqiXo" },
    ],
    media: [
      {
        kind: "loop",
        src: "/work/video-studio-launch.webp",
        still: "/work/video-studio-launch-still.webp",
        width: 270,
        height: 480,
        alt: "Opening seconds of the Video Studio launch film: the Studio's Preview and QA page playing the film itself, with the caption \"film that was made\".",
        caption: "Opening of the launch film, made in the Studio.",
      },
      {
        kind: "image",
        src: "/work/video-studio-home.webp",
        width: 1440,
        height: 900,
        alt: "Video Studio's home screen: two finished videos, one posted on LinkedIn and one on YouTube, and a sidebar with Create a video, Library, Storyboard, Preview and QA, and Publishing.",
        frame: "127.0.0.1:8765",
        caption: "The Studio runs locally in the browser.",
      },
    ],
  },
  {
    id: "shroti-host",
    name: "Shroti Host",
    status: "A business I built and run",
    summary:
      "A web hosting and domains business I built and run end to end: the website, the WHMCS client area with its own theme, the payment gateways, a license server, and a support assistant.",
    how: [
      "The website is Next.js. The client area is WHMCS with a custom theme.",
      "UPI payments show a QR for the exact invoice amount and are confirmed and credited automatically.",
      "Crypto payments are verified on chain before the invoice is credited.",
      "A license server issues signed entitlements for the modules sold on the store. The support assistant answers only from a checked knowledge base.",
    ],
    judgment: {
      title: "Credit money only on proof",
      body: "A payment is credited when the evidence says so: the UPI amount matches the invoice, or the transfer is confirmed on chain. Not when a customer says they paid.",
    },
    stack: ["Next.js", "TypeScript", "PHP", "WHMCS", "Linux"],
    links: [
      { label: "shrotihost.in", href: "https://shrotihost.in" },
      { label: "Founder page", href: "https://shrotihost.in/about/priyanshu-shroti" },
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
    ],
  },
  {
    id: "whmcs-modules",
    name: "WHMCS modules",
    status: "Sold on the Shroti Host store",
    summary:
      "The payment, messaging and sales tools behind my own billing, packaged for other hosting companies and licensed per installation.",
    how: [
      "WhatsApp Manager: WhatsApp messages from WHMCS for invoices, payments, tickets and verification.",
      "Smart Gateway Fees and Allocator: charge or discount by payment method, and choose which methods each customer sees.",
      "UPI QR Auto-Confirm: a UPI QR for the exact invoice amount, confirmed and credited automatically.",
      "Crypto Pay: USDT and Bitcoin to the seller's own wallets, verified on chain before they are credited. Social Proof Premium: small storefront popups showing recent purchases.",
    ],
    judgment: {
      title: "The tools behind my own billing",
      body: "These are the same tools Shroti Host's billing runs on, packaged for sale. Each license covers one installation, with signed entitlements from the license server.",
    },
    stack: ["PHP", "WHMCS", "MySQL"],
    links: [{ label: "Module store", href: "https://shrotihost.in/store" }],
    media: [
      {
        kind: "image",
        src: "/work/shrotihost-store.webp",
        width: 1600,
        height: 484,
        alt: "Three module cards from the Shroti Host store: WhatsApp Manager with an invoice reminder message, Social Proof Premium with a purchase popup, and Smart Gateway Fees and Allocator with per-method fees.",
        frame: "shrotihost.in/store",
      },
    ],
  },
  {
    id: "voice-agent",
    name: "Voice Agent",
    status: "Open source · MIT",
    summary:
      "A local-first platform for building, testing and running AI voice agents on your own Mac. Speech recognition, the language model and the voice all run locally.",
    how: [
      "Live conversations in the browser over WebRTC, with barge-in: Silero VAD for turn detection, whisper.cpp for speech-to-text, a local Ollama model, and Piper for the voice.",
      "Several businesses in one install, with workspace isolation enforced in the backend and per-workspace roles.",
      "Campaigns run on a persistent SQLite job queue that survives restarts without duplicating calls. Real telephony stays off until it is deliberately set up.",
      "The model can request only a fixed set of validated actions. It can't run commands or fetch URLs, and cloud-proxied models are refused.",
    ],
    judgment: {
      title: "Measured, not guessed",
      body: "On an M1 Pro, once the caller stops talking, the agent starts speaking after 1.06 s at the median and 2.04 s at p95. The benchmark and its method are in the repo.",
    },
    stack: ["Python", "FastAPI", "SQLite", "Next.js", "WebRTC", "whisper.cpp", "Piper", "Ollama"],
    links: [{ label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/voice-agent" }],
    media: [
      {
        kind: "image",
        src: "/work/voice-agent-playground.webp",
        width: 1440,
        height: 720,
        alt: "Voice Agent's voice playground: an agent speaking, with level meters for the caller and the agent, End, Mute and Interrupt buttons, and a live transcript.",
        frame: "localhost:3000",
      },
    ],
  },
  {
    id: "cpanel-repair",
    name: "cPanel ownership and permissions repair",
    status: "Open source · MIT",
    summary:
      "A cPanel plugin that lets users find and fix wrong file ownership and unsafe permissions in their own account: the usual cause of 403 and 500 errors after a restore or a migration.",
    how: [
      "The scan runs as the account's own user, walking the home directory in time-boxed chunks so large accounts never hit PHP's time limit. It knows cPanel's own layout, so public_html in group nobody and mail files in group mail are left alone.",
      "Fixes that need root go through one small helper behind a sudo rule that allows a single exact command. The job goes in on stdin and the result comes back on stdout, so root never writes a file inside the account's home.",
      "The helper walks each path one folder at a time and checks every step, changes ownership with lchown() and modes as the account's own user, so swapping a folder for a link in the middle of a repair gets nowhere.",
      "A container test suite installs the plugin, attacks the root helper and runs a full scan and repair on every push. It has also run end to end on a live cPanel server, which is where the screenshots come from.",
    ],
    judgment: {
      title: "Treat the account as hostile",
      body: "The account controls every file the root helper touches and can change them mid-run. A review of my first release found two ways to turn that into root. I reproduced both, fixed them, and now those attacks run in CI against every change.",
    },
    stack: ["PHP", "Bash", "Linux", "cPanel"],
    links: [
      {
        label: "Code on GitHub",
        href: "https://github.com/priyanshu-shroti01/cpanel-repair-file-ownership-permissions",
      },
    ],
    media: [
      {
        kind: "image",
        src: "/work/cpanel-repair-results.webp",
        width: 980,
        height: 740,
        alt: "The plugin after a scan of a test account: 5 ownership issues, 4 permission issues and 16 healthy files, with the first six entries in the list, such as an uploads folder owned by nobody and an index.php with mode 666, each with a Repair button.",
        frame: "cPanel · Repair File Ownership & Permissions",
        caption: "A scan of a test account with typical restore damage (first six of nine issues).",
      },
      {
        kind: "image",
        src: "/work/cpanel-repair-repaired.webp",
        width: 980,
        height: 480,
        alt: "The same account after Repair All: 0 ownership issues, 0 permission issues, 24 healthy files.",
        frame: "cPanel · Repair File Ownership & Permissions",
        caption: "After Repair All, the plugin scans again: nothing left.",
      },
    ],
    privilegeDiagram: true,
  },
];

export const SMALLER_BUILDS: { name: string; summary: string; href: string }[] = [
  {
    name: "WHMCS upcoming-expiry widget",
    summary: "An admin dashboard widget that lists services expiring soon. Hooks only, no core changes.",
    href: "https://github.com/priyanshu-shroti01/whmcs-upcoming-expiry-notification",
  },
  {
    name: "WordPress WhatsApp notifications",
    summary: "WhatsApp alerts for new users, comments and WooCommerce order status changes, to the admin and to customers.",
    href: "https://github.com/priyanshu-shroti01/wordpress-whatsapp-notification",
  },
];

/** Engineering decisions that repeat across the builds. */
export const PRINCIPLES: { rule: string; detail: string; where: string[] }[] = [
  {
    rule: "A person approves what can't be undone",
    detail: "Money, bulk messages, deletions and security changes wait for a human. Approvals are recorded, and in Video Studio bound to a hash of the exact files.",
    where: ["AI operations console", "Video Studio"],
  },
  {
    rule: "Agents get tools, not a shell",
    detail: "Models choose from a fixed catalog of validated actions. Nothing an agent writes is ever run as a command.",
    where: ["AI operations console", "Voice Agent"],
  },
  {
    rule: "A deploy proves itself before it takes traffic",
    detail: "Blue/green deploys behind a smoke gate: the new build takes traffic only after its smoke tests pass.",
    where: ["AI operations console"],
  },
  {
    rule: "Money is credited on proof",
    detail: "UPI payments are matched to the exact invoice amount. Crypto is verified on chain before the invoice is marked paid.",
    where: ["Shroti Host", "WHMCS modules"],
  },
  {
    rule: "Licenses are signed, not trusted",
    detail: "A license server issues signed entitlements, one installation per license.",
    where: ["Shroti Host", "WHMCS modules"],
  },
  {
    rule: "Facts come from the source",
    detail: "Prices in a video are checked against the brand's site and read back by OCR. The support assistant answers only from a checked knowledge base.",
    where: ["Video Studio", "Shroti Host"],
  },
  {
    rule: "Privilege stays small",
    detail: "One root helper, one scoped sudo rule, no shell, no client-supplied paths.",
    where: ["cPanel repair plugin"],
  },
];
