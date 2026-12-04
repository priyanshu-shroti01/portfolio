import type { Project } from "../types";

export const OPEN_SOURCE: Project[] = [
  {
    slug: "cpanel-repair",
    name: "cPanel ownership and permissions repair",
    category: "open-source",
    status: "Open source · MIT",
    tagline:
      "A cPanel plugin that lets users find and fix wrong file ownership and unsafe permissions in their own account, through one narrowly audited root helper.",
    audience: "Hosting companies on cPanel and WHM, and their customers who hit 403 and 500 errors after a restore or a migration.",
    overview: [
      "After a restore or a migration, files often end up owned by the wrong user or with unsafe modes, and the site answers 403 or 500. Usually that means a support ticket and a root shell. This plugin lets the account holder scan their own home directory and fix it themselves.",
      "Fixing ownership needs root, and the account controls every file root is about to touch. That makes it a security project as much as a cPanel one.",
    ],
    how: [
      "The scan runs as the account's own user, walking the home directory in time-boxed chunks so large accounts never hit PHP's time limit. It knows cPanel's own layout, so public_html in group nobody and mail files in group mail are left alone.",
      "Fixes that need root go through one small helper behind a sudo rule that allows a single exact command. The job goes in on stdin and the result comes back on stdout, so root never writes a file inside the account's home.",
      "The helper walks each path one folder at a time and checks every step, changes ownership with lchown() and modes as the account's own user, so swapping a folder for a link in the middle of a repair gets nowhere.",
      "Every change goes to the account's log and to a root-owned audit log.",
    ],
    diagram: {
      title: "Privilege boundary",
      caption: "How the plugin splits privilege, from its security notes.",
      layers: [
        { nodes: [{ name: "cPanel UI and scan", detail: "runs as the account user, inside /home/<user> only" }], arrow: "repair request: flagged entries only" },
        { nodes: [{ name: "Scoped sudo rule", detail: "one exact command, job on stdin, never a shell", tone: "dashed" }], arrow: "stdin" },
        { nodes: [{ name: "Root helper", detail: "walks folder by folder · never follows a link · account's own uid · cPanel groups kept", tone: "accent" }], arrow: "stdout" },
        { nodes: [{ name: "Audit trail", detail: "account log + root-owned log" }] },
      ],
    },
    decisions: [
      {
        title: "Treat the account as hostile",
        body: "The account controls every file the root helper touches and can change them mid-run. A review of my first release found two ways to turn that into root. I reproduced both, fixed them, and those attacks now run in CI against every change.",
      },
      {
        title: "No shared files between user and root",
        body: "The job comes in on stdin and the result goes out on stdout, and the sudo rule names one exact command line, so sudo itself refuses any extra argument.",
      },
      {
        title: "Check every step, change without following",
        body: "Each path is walked one folder at a time, checking device and inode at each step. Ownership changes never follow a link, modes change under the account's own user id so the kernel refuses files it doesn't own, and files with extra hard links are refused.",
      },
      {
        title: "Layered checks on purpose",
        body: "The app and the helper validate independently, and before every call the app checks that the helper is root-owned and not writable by anyone else.",
      },
      {
        title: "Tested by attacking it",
        body: "A container suite installs the plugin on AlmaLinux with real sudo, attacks the helper as the account (arguments, path tricks, both swap races, hard links), checks the system's password files are unchanged, then runs a full scan and repair.",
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
    stack: ["PHP", "Bash", "Linux", "cPanel", "Docker", "GitHub Actions"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/cpanel-repair-file-ownership-permissions" },
      {
        label: "Security notes",
        href: "https://github.com/priyanshu-shroti01/cpanel-repair-file-ownership-permissions/blob/main/docs/SECURITY.md",
      },
    ],
    code: "Open source under the MIT license.",
    caseStudies: ["cpanel-plugin-root-escalations"],
    related: ["server-hardening", "ai-operations-console"],
    featured: true,
    schemaType: "SoftwareSourceCode",
  },
  {
    slug: "claude-skills",
    name: "claude-skills",
    category: "open-source",
    alsoIn: ["ai"],
    status: "Public on GitHub · my skills under MIT",
    tagline:
      "My Claude Code working environment: my own skills, agent charters and workflows for hosting, WHMCS, security and shipping, plus a curated collection of third-party skills under their own licenses.",
    audience: "Developers who use Claude Code and want a ready, versioned setup, especially for hosting and server work.",
    overview: [
      "A versioned Claude Code environment with installers and self-tests. Part of it is mine: skills such as WHMCS operations, webhook security, a cPanel and WHM guide, Linux server diagnostics and production readiness, plus agent charters and workflows.",
      "The rest is a curated collection: third-party skills kept in their own folder under their upstream licenses. They aren't my work, aren't covered by the repo's MIT license and aren't shipped in the plugin, and the README says so.",
    ],
    how: [
      "Install with the bootstrap scripts or as a Claude Code plugin from the repo's marketplace.",
      "A router skill points a request at the right skill, and self-tests check the setup after install.",
    ],
    decisions: [
      {
        title: "Mine and theirs, kept apart",
        body: "My skills live in one folder under MIT; third-party skills live in another under their own licenses, and only mine ship in the plugin.",
      },
      {
        title: "Skills from real work",
        body: "The original skills come from running a hosting business: WHMCS, cPanel and WHM, webhook security, server diagnostics.",
      },
    ],
    media: [],
    stack: ["Markdown", "Shell", "Claude Code"],
    links: [{ label: "Repo on GitHub", href: "https://github.com/priyanshu-shroti01/claude-skills" }],
    code: "Public on GitHub. My skills are MIT; the third-party collection keeps its upstream licenses.",
    related: ["ai-operations-console"],
    schemaType: "SoftwareSourceCode",
  },
  {
    slug: "whmcs-expiry-widget",
    name: "WHMCS upcoming-expiry widget",
    category: "open-source",
    alsoIn: ["whmcs"],
    status: "Public on GitHub · early work",
    tagline: "An admin dashboard widget that lists the active services due in the next seven days. Hooks only, no core changes.",
    audience: "WHMCS admins who want renewals coming up in front of them when they log in.",
    overview: [
      "A small early project: one WHMCS hook that adds a dashboard widget listing active services whose next due date is within a week, with the client and product next to each.",
    ],
    how: [
      "It registers an admin home widget hook and runs one query through WHMCS's Capsule query builder across services, clients and products.",
      "It only shows the list. Email or WhatsApp reminders are listed in its README as future work.",
    ],
    decisions: [
      {
        title: "Hooks, not core edits",
        body: "Everything goes through WHMCS's hook system, so an update to WHMCS can't overwrite it and removing it is deleting one file.",
      },
    ],
    media: [],
    stack: ["PHP", "WHMCS"],
    links: [{ label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/whmcs-upcoming-expiry-notification" }],
    code: "Public on GitHub.",
    related: ["whatsapp-manager"],
    schemaType: "SoftwareSourceCode",
  },
  {
    slug: "wordpress-whatsapp",
    name: "WordPress WhatsApp notifications",
    category: "open-source",
    status: "Public on GitHub · adapted from a GPL plugin",
    tagline:
      "WhatsApp alerts for new users, comments and WooCommerce order changes, sent through WAShroti. Adapted from an existing GPL notification plugin.",
    audience: "WordPress and WooCommerce store owners who want order updates on WhatsApp.",
    overview: [
      "This is not a plugin I wrote from scratch. It is weDevs' GPL notification plugin (Texty), adapted to send through WAShroti: I added a WAShroti gateway and rebranded it, so stores on WAShroti can use a mature plugin instead of waiting for a new one.",
    ],
    how: [
      "WordPress and WooCommerce hooks trigger messages for new registrations, comments and order status changes, to the admin and to customers.",
      "The WAShroti gateway class sends them through a linked WhatsApp number.",
    ],
    decisions: [
      {
        title: "Adapt before rebuilding",
        body: "A working GPL plugin with the right hooks already existed, so adding a gateway was the fastest honest way to let stores send through WAShroti. A from-scratch WooCommerce plugin is a separate project.",
      },
    ],
    media: [],
    stack: ["PHP", "WordPress", "WooCommerce"],
    links: [{ label: "Code on GitHub", href: "https://github.com/priyanshu-shroti01/wordpress-whatsapp-notification" }],
    code: "Public on GitHub, under the GPL like the plugin it's based on.",
    related: ["washroti", "whatsapp-manager"],
    schemaType: "SoftwareSourceCode",
  },
];
