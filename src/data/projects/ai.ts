import type { Project } from "../types";

export const AI: Project[] = [
  {
    slug: "ai-operations-console",
    name: "AI operations console",
    category: "ai",
    status: "In production · runs Shroti Host's operations · code private",
    tagline:
      "AI employees work Shroti Host's tickets, WhatsApp and billing with real tools from a fixed catalog, while anything risky waits for a person's approval.",
    audience: "Me, as the one operator of a hosting business. Customers meet it as replies to their tickets and messages.",
    overview: [
      "An AI CEO and a team of AI employees in support, WHMCS, finance, infrastructure, marketing and development run the routine work of Shroti Host. Each employee has a role, a manager, an allowlist of tools and rules about what it may do alone.",
      "The whole design rests on one idea: the risk in an agent is the action, not the sentence. So the model proposes, a fixed catalog decides what is possible at all, and a person signs off on anything that moves money, messages many customers or can't be undone.",
    ],
    how: [
      "Work comes in from WHMCS tickets, a signed WhatsApp webhook, email, monitoring findings, daily routines and my own objectives.",
      "The AI CEO plans and assigns it. Every step an employee proposes goes through a policy engine that decides: run it, ask for approval, or refuse.",
      "Approved steps run through executors: the WHMCS API, an allowlist of WHM functions, messaging, and a small root broker for host actions. Results are verified and recorded.",
      "Every model call goes through my own gateway, which falls back to other providers when one is down.",
    ],
    diagram: {
      title: "How a step gets done",
      caption: "Models only ever propose; the catalog and the policy engine decide what can run.",
      layers: [
        {
          label: "Inputs",
          nodes: [{ name: "Tickets", detail: "WHMCS" }, { name: "WhatsApp", detail: "signed webhook" }, { name: "Email" }, { name: "Monitoring + routines" }],
          arrow: "work items",
        },
        { label: "Plan", nodes: [{ name: "AI CEO", detail: "assigns, ranks, de-duplicates" }, { name: "AI employees", detail: "propose typed steps" }], arrow: "proposed step" },
        {
          label: "Decide",
          nodes: [
            { name: "Policy engine", detail: "run · approve · refuse", tone: "accent" },
            { name: "Approval", detail: "manager, CEO or me on WhatsApp, bound to a hash of the step" },
          ],
          arrow: "approved step",
        },
        {
          label: "Act",
          nodes: [{ name: "WHMCS API" }, { name: "WHM allowlist" }, { name: "Messaging" }, { name: "Root broker", detail: "fixed actions over a Unix socket" }],
          arrow: "result",
        },
        { label: "Record", nodes: [{ name: "Audit log + verification", detail: "SQLite" }] },
      ],
    },
    decisions: [
      {
        title: "Tools, never a shell",
        body: "Employees choose from a catalog of typed tools, each with a risk class and a policy floor. There is no shell, no SQL, no arbitrary HTTP and no free-text command anywhere in it. Money tools are forbidden or mine alone.",
      },
      {
        title: "Approval bound to the exact step",
        body: "A manager may approve the lowest-risk steps in their own department, the CEO a little more, and I approve anything a customer will see, anything touched by customer text (a prompt-injection defense) and anything reserved to me. Nobody approves their own step, and the approval is tied to a hash of the step and re-checked when it runs.",
      },
      {
        title: "Approvals from my phone",
        body: "I approve on WhatsApp by replying with a short single-use code that expires within a day. Only my number on the signed webhook counts, and the most sensitive items need a console sign-in instead.",
      },
      {
        title: "A reseller token, narrowed in code",
        body: "WHM's token could do far more than the console needs. A frozen allowlist of WHM and cPanel functions, each with exact parameters, throws before a request is even built: a few diagnostics run on their own, and fixes like AutoSSL or a PHP version change need approval.",
      },
      {
        title: "Host actions closed by construction",
        body: "The root broker accepts a fixed list of actions. Service names come from frozen lists and command arguments are rebuilt from literals, so there is no string for an injection to land in.",
      },
      {
        title: "Drafts that can't be sent don't get proposed",
        body: "Every draft is checked at hand-in with the same build that approval runs. A campaign is refused while there is no way to send it, so I'm never asked to approve something that can't happen.",
      },
    ],
    sections: [
      {
        title: "The AI CEO",
        body: [
          "Every two hours the CEO creates work only from records, such as an unpaid invoice or an active goal, ranked by what's at stake, de-duplicated and capped per employee. It keeps memory between cycles, takes back blocked work, and filters approvals so only real questions reach me.",
        ],
      },
      {
        title: "Court-style review",
        body: [
          "Big decisions go on trial before they run. A prosecutor and a defense argue, five fixed jurors vote blind (a first-time customer, an accountant, a rival host, a server engineer and a lawyer), and a judge lists the charges that stuck and what would change the verdict. It's adapted from an MIT-licensed court skill, credited in the code.",
        ],
      },
      {
        title: "Studio and change worker",
        body: [
          "The CEO can ask for a change to the website or to the console itself. A worker builds it: site changes get a private preview link, console changes are type-checked and tested against the live commit.",
          "After approval the worker commits, runs the blue/green deploy, checks health and rolls back by itself on failure. Changes are tiered: normal ones the CEO may pass, ones touching tools or tests need me, and ones touching approvals, budgets, auth or deploys need my password step-up. Because the build runs as root, added code may not use process, file, network or eval APIs.",
        ],
      },
      {
        title: "MCP gateway",
        body: [
          "External MCP servers connect over Streamable HTTP only, so no third-party package runs on the server. Each tool is pinned by a hash of its name, description and schema, and a new or changed tool is quarantined until reviewed. Access is deny-by-default per employee, acting through MCP always needs approval, and every result is treated as untrusted input.",
        ],
      },
      {
        title: "WhatsApp inbound and customer voice",
        body: [
          "Customer messages arrive on a webhook signed with HMAC-SHA256 over timestamp and body, checked in constant time within a five-minute window and de-duplicated by message id. Replies are marked as coming from an AI agent.",
          "Reply style is learned from replies I typed myself, never from the console's own. Style only: prices, dates and claims come only from verified knowledge.",
        ],
      },
      {
        title: "Deploys and model budget",
        body: [
          "Two slots behind a deploy lock. A dirty tree is refused, a smoke test runs before traffic flips, and rollback only flips to a slot that answers. A live guard refuses a build that is missing the live slot's commit, added after the change worker once left commits live that were on no branch.",
          "Model calls have a daily cap, split into a reserve, a floor for critical departments and a share earned by verified results, never by activity. Code gathers the facts, prompts are cached, and no call is made when the inputs haven't changed.",
        ],
      },
      {
        title: "The public team page",
        body: [
          "The only page anyone can see without signing in is an org chart with portraits and live states. It is built from an allowlist: name, title, department, state and a generic activity label. Customers, money, objectives and real ids never reach it.",
        ],
      },
    ],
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
    stack: ["Next.js", "React", "TypeScript", "Node.js", "SQLite", "Tailwind CSS", "three.js", "MCP"],
    links: [{ label: "Public team page", href: "https://agents.shrotihost.in/team" }],
    code: "Code is private. The team page is the only public part.",
    related: ["claude-fleet", "shroti-host", "washroti"],
    featured: true,
    schemaType: "SoftwareApplication",
  },
  {
    slug: "claude-fleet",
    name: "Claude Fleet",
    category: "ai",
    status: "In production · internal · code private",
    tagline:
      "A self-hosted gateway and dashboard that runs several Claude Code worker accounts behind one API key, routes each request to an account with headroom, and fails over to other providers and a local model.",
    audience: "My own agents and tools, starting with the AI operations console. It is not a product for other people.",
    overview: [
      "The operations console and my other tools make a lot of model calls. Claude Fleet puts the Claude Code accounts I run behind one gateway: it tracks how much capacity each has left, routes every request to one that can take it, and keeps working when an account or a provider can't.",
      "It has three parts: small capacity agents, a control plane with a dashboard and API on its own Postgres, and a gateway on the host that holds the tokens.",
    ],
    how: [
      "One unprivileged capacity agent per account, read-only outside its own folder and outbound-only, reports its usage windows.",
      "The control plane (Next.js on Postgres) stores readings, decides routes and shows accounts, routing, sessions, usage, events, keys and users. API keys are scoped and stored hashed, with admin, member and viewer roles.",
      "The gateway takes one key, asks the control plane which account to use, attaches that account's token, which only the gateway holds, and forwards the request. Every response is labeled with the provider and model that served it.",
      "A login manager adds accounts: the official CLI runs the sign-in in a terminal session, and the code you paste is encrypted in the browser so only the login manager can read it.",
    ],
    diagram: {
      title: "Architecture",
      caption: "The control plane decides; only the gateway on the host ever touches a token.",
      layers: [
        { label: "Callers", nodes: [{ name: "Operations console" }, { name: "Other tools" }], arrow: "one API key" },
        { label: "Host", nodes: [{ name: "Gateway", detail: "holds tokens · labels every response", tone: "accent" }], arrow: "which account?" },
        {
          label: "Control plane",
          nodes: [{ name: "Routing API", detail: "never routes on unknown capacity" }, { name: "Dashboard", detail: "roles, scoped keys" }, { name: "Postgres", detail: "readings, events, sessions" }],
        },
        {
          label: "Around it",
          nodes: [{ name: "Capacity agents", detail: "one per account, read-only" }, { name: "Login manager", detail: "encrypted code paste" }, { name: "Fallback route", detail: "hosted models, then local" }],
        },
      ],
    },
    decisions: [
      {
        title: "The control plane never holds a credential",
        body: "Only the gateway on the host touches tokens. The dashboard sees status and a token hash, so a breach of the web app gives an attacker nothing to call a model with.",
      },
      {
        title: "A stale reading is not capacity",
        body: "An account whose usage is unknown is never routed to, a usage window that has rolled over counts as inferred until a fresh reading confirms it, and \"no account available\" is a valid answer rather than a guess.",
      },
      {
        title: "Routing strategies with a margin",
        body: "Least used, most available, fastest reset, balanced or manual, plus a headroom margin that only applies while another account can take the request, so the margin never turns a usable account into an outage.",
      },
      {
        title: "Failover at every layer",
        body: "If the control plane is unreachable, the gateway falls back to a configured account, then the last route, then local accounts. A busy account spills over to the next, and a model an account refuses is skipped for a few minutes.",
      },
      {
        title: "Retention by design",
        body: "A nightly job keeps readings for 30 days, events for 90, sessions and login attempts for a day, and key usage for a little over a year, so the database stays small and holds nothing it doesn't need.",
      },
    ],
    sections: [
      {
        title: "The AI gateway with fallbacks",
        body: [
          "Inside the gateway is a failover route so the console keeps working when Claude can't serve it: first Claude, then open models on free hosted providers, then a small model running on the server itself.",
          "A concrete model name only ever goes to the provider that owns it, so a caller never silently gets a different model. Switching providers takes a named route, and each response records which model answered.",
          "Failures are classified, and each class sets its own breaker: an auth failure parks a provider for a while, a quota error until its retry time, a rate limit for seconds to minutes, an outage after repeated errors. A daily ledger keeps free allocations from running dry, and fallback only happens before the first byte is sent, so answers are never spliced from two models.",
          "The local model is a small instruct model under Ollama, capped in systemd on memory, CPU and concurrency so it can never starve the production server. The honest limits: big agent prompts exceed the free tiers' per-minute limits, and the local model is slow. It's a last resort that keeps work moving, not a replacement.",
        ],
      },
    ],
    media: [],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Node.js", "Python", "Ollama", "systemd"],
    links: [],
    code: "Code is private, and the dashboard is behind a login, so this page uses diagrams instead of screenshots.",
    related: ["ai-operations-console"],
    schemaType: "SoftwareApplication",
  },
  {
    slug: "video-studio",
    name: "Video Studio",
    category: "ai",
    status: "Source-available · runs on a Mac",
    tagline:
      "A ₹0 AI video studio on a Mac: a product brief becomes a branded, narrated, fact-checked Short or Reel with real product footage, and a person approves before anything is published.",
    audience: "Small businesses and marketers who want short product videos without subscriptions or API keys.",
    overview: [
      "Video Studio turns a short product brief into a finished vertical or horizontal marketing video: concepts, a storyboard, narration, captions, rendering and quality checks, then publishing to YouTube or Instagram once a person approves.",
      "Everything runs locally and offline. There is no subscription and no API key.",
    ],
    how: [
      "A brief becomes three concepts built on templates. Templates own layout and animation; a local model (Ollama) may only write copy inside validated slots, and every number comes from facts verified on the brand's own website.",
      "After a person approves the storyboard, the voice (Kokoro), rendering (Remotion) and mixing (FFmpeg) all run locally, with animations anchored to the spoken words.",
      "QA runs on the finished file: decode, loudness, caption timing, measured audio and video offset, and OCR that reads every price back digit by digit.",
      "Approval is bound to a hash of the exact files. Publishing is a separate, confirmed step, and an upload is refused if the account doesn't belong to the video's brand.",
    ],
    diagram: {
      title: "From brief to published",
      caption: "A person decides twice; deterministic code owns timing, layout, facts and file integrity.",
      layers: [
        { nodes: [{ name: "Brief" }, { name: "Verified facts", detail: "from the brand's own site" }], arrow: "templates + local model fill slots" },
        { nodes: [{ name: "Storyboard", detail: "three concepts" }, { name: "Approval", detail: "a person picks and signs off", tone: "accent" }], arrow: "render locally" },
        { nodes: [{ name: "Render", detail: "Kokoro · Remotion · FFmpeg" }, { name: "QA on the file", detail: "loudness · sync · captions · OCR prices" }], arrow: "hash-bound approval" },
        { nodes: [{ name: "Publish", detail: "confirmed step, brand's own account only" }] },
      ],
    },
    decisions: [
      {
        title: "AI proposes, code decides",
        body: "The first version let the model design the video. It passed QA but looked empty and invented labels, so I replaced it with a hybrid: templates own layout and timing, the model writes inside slots that are validated.",
      },
      {
        title: "Numbers are read back",
        body: "Every price is checked against the brand's site before the storyboard, then OCR'd from the rendered frames digit by digit, so a wrong price can't ship even if every earlier step missed it.",
      },
      {
        title: "Approval is bound to the bytes",
        body: "Approving a video records a hash of the exact files. Change anything and the approval no longer applies.",
      },
      {
        title: "It made its own launch film",
        body: "The launch film went through the same pipeline and approval gates as any other video. Making it exposed real bugs, such as QA passing its OCR checks when the OCR engine itself had failed. They are fixed, with tests.",
      },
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
        frame: "localhost:8765",
        caption: "The Studio runs locally in the browser.",
      },
    ],
    stack: ["Python", "TypeScript", "React", "Remotion", "FFmpeg", "Ollama", "Kokoro TTS"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/video-studio" },
      { label: "Launch film on LinkedIn", href: "https://lnkd.in/p/gTd-psxr" },
      { label: "A Short it made, on YouTube", href: "https://youtube.com/shorts/mGSbWJHqiXo" },
    ],
    code: "Source-available on GitHub under the PolyForm Shield license.",
    related: ["voice-agent", "ai-operations-console"],
    featured: true,
    schemaType: "SoftwareSourceCode",
  },
  {
    slug: "voice-agent",
    name: "Voice Agent",
    category: "ai",
    alsoIn: ["open-source"],
    status: "Open source · MIT",
    tagline:
      "A local-first platform for building, testing and running AI voice agents on your own Mac. Speech recognition, the language model and the voice all run locally.",
    audience: "Small businesses that want phone-style voice agents, lead capture and campaigns without sending calls to a cloud AI.",
    overview: [
      "Voice Agent is a dashboard and backend for building voice agents, talking to them live in the browser, running campaigns and keeping the records a business needs. Several businesses can share one install, each in its own workspace.",
    ],
    how: [
      "Live conversations in the browser over WebRTC, with barge-in: Silero VAD for turn detection, whisper.cpp for speech-to-text, a local Ollama model, and Piper for the voice, one sentence at a time.",
      "Workspace isolation is enforced in the backend, with roles per workspace.",
      "Campaigns run on a persistent SQLite job queue that survives restarts without duplicating calls. Real telephony stays off until it is deliberately set up.",
      "The model can request only a fixed set of validated actions. It can't run commands or fetch URLs.",
    ],
    diagram: {
      title: "One turn of a conversation",
      caption: "The engine doesn't know the transport, so the same pipeline serves browser, simulated and phone calls.",
      layers: [
        { nodes: [{ name: "Caller", detail: "browser over WebRTC" }], arrow: "audio" },
        { nodes: [{ name: "Silero VAD", detail: "end of turn" }, { name: "whisper.cpp", detail: "speech to text" }], arrow: "text" },
        { nodes: [{ name: "Local model", detail: "Ollama · fixed tools · knowledge search", tone: "accent" }], arrow: "reply, sentence by sentence" },
        { nodes: [{ name: "Piper", detail: "text to speech" }], arrow: "audio back" },
      ],
    },
    decisions: [
      {
        title: "No silent cloud fallback",
        body: "Ollama can proxy some models to the cloud. Voice Agent detects those and refuses them, so \"local\" stays true.",
      },
      {
        title: "Compliance fails closed",
        body: "Consent, do-not-disturb lists, calling hours and caps are checked before a call, and if a check can't run, the call doesn't happen.",
      },
      {
        title: "Telephony is opt-in",
        body: "The phone adapter is off by default and turns on only once its prerequisites are recorded.",
      },
      {
        title: "Keeping the license clean",
        body: "Piper is GPL, so it runs as a separate process over HTTP and the project stays MIT.",
      },
      {
        title: "Measured, not guessed",
        body: "On an M1 Pro, once the caller stops talking, the agent starts speaking after 1.06 s at the median and 2.04 s at p95. The benchmark and its method are in the repo.",
      },
    ],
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
    stack: ["Python", "FastAPI", "SQLite", "Next.js", "WebRTC", "whisper.cpp", "Piper", "Ollama"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/voice-agent" },
      { label: "Benchmarks", href: "https://github.com/priyanshu-shroti01/voice-agent/blob/main/docs/BENCHMARKS.md" },
    ],
    code: "Open source under the MIT license.",
    related: ["video-studio", "ai-operations-console"],
    featured: false,
    schemaType: "SoftwareSourceCode",
  },
];
