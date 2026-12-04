import type { Project } from "../types";

export const INFRASTRUCTURE: Project[] = [
  {
    slug: "server-migration",
    name: "Server migration and the tunnel",
    category: "infrastructure",
    status: "Done · November and December 2026",
    tagline:
      "Moving hosting, billing, the AI console and their databases to a new server, then keeping the sites up through the new host's routing outage with a Cloudflare Tunnel.",
    audience: "Shroti Host's customers, who shouldn't notice the move at all.",
    overview: [
      "Everything Shroti Host runs moved to a new server: the hosting control panel and its accounts, the billing portal, the AI operations console, the Fleet gateway, WAShroti's database and the services around them.",
      "The goal was a move customers wouldn't notice, with the old server kept running as a fallback while the new one took over.",
    ],
    how: [
      "A control panel restore for the hosting accounts, plus my own cutover scripts for databases and services.",
      "After cutover, a checklist pass over every service: unit overrides, service users, scheduled jobs, certificates, DNS zones, logs and security tools.",
      "When the new host's upstream routing failed the next morning, a Cloudflare Tunnel turned the server's outbound connection into the way in.",
    ],
    diagram: {
      title: "During the outage",
      caption: "Visitors reach the server through a connection the server itself opened, so a broken inbound route no longer matters.",
      layers: [
        { nodes: [{ name: "Visitors" }], arrow: "HTTPS" },
        { nodes: [{ name: "Cloudflare edge" }], arrow: "tunnel" },
        { nodes: [{ name: "cloudflared", detail: "outbound from the server", tone: "accent" }], arrow: "local HTTPS" },
        { nodes: [{ name: "Apache", detail: "real visitor IP restored" }, { name: "Portal · console · sites" }] },
      ],
    },
    decisions: [
      {
        title: "Keep the old server as a fallback, but silent",
        body: "The old box stayed up in case something was missed, with its scheduled jobs and agents stopped so it couldn't act on stale data.",
      },
      {
        title: "Find what a restore doesn't copy",
        body: "Unit drop-ins, shared libraries, logrotate rules, service users, brute-force protection and the timezone all needed fixing by hand. Each is on the checklist now.",
      },
      {
        title: "Turn the proxy off when it makes things worse",
        body: "Putting Cloudflare's proxy in front during the outage made it worse, because its edges couldn't reach the server either. I reverted within minutes and moved to the tunnel, which only needs the server to dial out.",
      },
      {
        title: "Keep the audit trail honest",
        body: "Behind a tunnel every request looks local. Apache restores the visitor's real address from trusted headers, because billing investigations depend on knowing who did what.",
      },
      {
        title: "Keep the guard after the fix",
        body: "When the provider fixed its routing, the tunnel stayed, with the rollback written down. It doesn't cover mail or customer domains, and that limit is documented too.",
      },
    ],
    media: [],
    stack: ["Linux", "cPanel and WHM", "Apache", "Cloudflare Tunnel", "MariaDB", "PostgreSQL", "systemd"],
    links: [],
    code: "Infrastructure work, no code to link. The full story is in the case study.",
    caseStudies: ["server-move-and-routing-outage", "registrar-module-slow-pages"],
    related: ["server-hardening", "offsite-backups"],
    schemaType: "CreativeWork",
  },
  {
    slug: "server-hardening",
    name: "Hardening a shared hosting server",
    category: "infrastructure",
    status: "In production",
    tagline:
      "fail2ban and cPHulk that actually run, a rate-limit jail tuned on real traffic, an IPv4 preference that fixed failing outbound calls, and PHP mitigations while a patch was pending.",
    audience: "Customers on a shared server, who depend on it staying up and staying theirs.",
    overview: [
      "A shared hosting server is attacked all day by scanners and password guessers, and every customer on it pays for a gap. This is the hardening I did and, as importantly, the checks that it is actually working.",
    ],
    how: [
      "fail2ban with SSH and repeat-offender jails, using the system firewall, and cPHulk for control panel logins.",
      "A rate-limit jail across every site's access log, which bans an address that sends too many non-static requests in a minute.",
      "System-wide PHP settings that switch off a vulnerable feature until a PHP release fixes it.",
    ],
    decisions: [
      {
        title: "Check that protection is running, not just installed",
        body: "On one server fail2ban had been dead for two months because its config lacked one header line, so no jail was running. Now its status is part of every health check.",
      },
      {
        title: "Tune the limit on real traffic",
        body: "I set the rate limit above the measured peaks of search crawlers and the server's own calls. When it then banned me for browsing image-heavy pages, I excluded Next.js image and prefetch requests from the count instead of raising the limit for everyone.",
      },
      {
        title: "No web jails behind the tunnel",
        body: "Once sites arrived through the Cloudflare Tunnel, every web request came from the server itself, so web jails would ban the tunnel. Only SSH and repeat-offender jails run there, with cPHulk on for the control panel.",
      },
      {
        title: "Prefer IPv4 when IPv6 is broken",
        body: "The server had an IPv6 address but no IPv6 route out, so outbound calls stalled on IPv6 first and payment and registry lookups failed. A one-line address preference fixed it until the route exists.",
      },
      {
        title: "Mitigate before the patch",
        body: "When a PHP flaw was disclosed with no fix yet, I turned off the affected feature for every PHP version on the server, with a note to remove it once PHP ships the fix.",
      },
    ],
    media: [],
    stack: ["Linux", "fail2ban", "firewalld", "cPHulk", "PHP", "Apache"],
    links: [],
    code: "Infrastructure work, no code to link.",
    related: ["server-migration", "cpanel-repair", "whmcs-on-php-8-3"],
    schemaType: "CreativeWork",
  },
  {
    slug: "whmcs-on-php-8-3",
    name: "WHMCS 9 on PHP 8.3, tuned",
    category: "infrastructure",
    alsoIn: ["whmcs"],
    status: "In production",
    tagline:
      "Upgrading the billing portal to WHMCS 9 on PHP 8.3 with ionCube, finding what silently broke, and tuning PHP-FPM and OPcache on measurements.",
    audience: "Everyone who pays an invoice or opens a ticket on the Shroti Host portal.",
    overview: [
      "WHMCS 9 is encoded for PHP 8.2 and 8.3 only, so the upgrade was also a PHP upgrade, on a server where several PHP versions run side by side. Most of the work was in what broke quietly.",
    ],
    how: [
      "A database backup, then the WHMCS upgrade, then the PHP version switch for the portal, its cron jobs and every module.",
      "Later, PHP and ionCube updates across all installed PHP versions, with a backup of every config and a package-manager rollback ready.",
    ],
    decisions: [
      {
        title: "Check every cron line after a PHP change",
        body: "The main WHMCS cron moved to PHP 8.3, but a module's separate cron line didn't and failed silently for two days. Now every line is checked, not just the main one.",
      },
      {
        title: "Know which PHP the command line runs",
        body: "Inside the portal's folder the panel's php wrapper still resolved to the old version, so scripts exited silently. WHMCS command-line work now always names the PHP 8.3 binary, and the deploy scripts do too.",
      },
      {
        title: "Fix the security policy that stopped applying",
        body: "WHMCS 9 bundles a newer Smarty, and one removed constant made my module's whole template security policy skip silently. It's guarded now, and tests confirm the policy is on.",
      },
      {
        title: "OPcache on measurements, not on a banner",
        body: "WHMCS shows a warning to disable OPcache. I kept it on, because the settings WHMCS actually breaks on were already safe, and cut the revalidation delay so an update takes effect in seconds. When the PHP 8.3 move silently left the portal with no OPcache at all, I installed and configured it for 8.3 too.",
      },
      {
        title: "Don't tune what isn't the bottleneck",
        body: "I measured the pool before adding workers: it never came close to its limit, and a cold worker was no slower than a warm one. Page time was WHMCS building the page, so more workers would not have helped.",
      },
    ],
    media: [],
    stack: ["WHMCS", "PHP 8.3", "ionCube", "PHP-FPM", "OPcache", "MariaDB"],
    links: [],
    code: "Infrastructure work, no code to link.",
    caseStudies: ["whois-hang-php-workers", "registrar-module-slow-pages", "wrong-customer-identity"],
    related: ["shroti-whmcs-theme", "server-hardening"],
    schemaType: "CreativeWork",
  },
  {
    slug: "offsite-backups",
    name: "Encrypted offsite backups",
    category: "infrastructure",
    status: "Built and restore-tested · waiting to be switched on",
    tagline:
      "A nightly backup of the business data only (databases and config), encrypted on the server before it leaves, with daily and monthly retention and a tested restore.",
    audience: "Me, and every customer whose billing history lives in those databases.",
    overview: [
      "Server snapshots protect against a disk failure, not against losing the server or the provider. This job copies the data the business can't rebuild to storage somewhere else.",
      "It is built and both the backup and a restore have been tested. It isn't running yet: it waits for a storage sign-in that I have to do myself.",
    ],
    how: [
      "Nightly: dump the billing database and the other application databases, copy the configuration the services need, and pack it.",
      "Encrypt it with AES-256 on the server, then upload it with rclone to cloud storage that the backup can write but not browse.",
      "Keep 14 daily and 12 monthly copies, and write a status file for monitoring.",
    ],
    decisions: [
      {
        title: "Back up what can't be rebuilt",
        body: "Business data and config only, not the operating system or code that lives in git, so each nightly copy stays small enough to send every day.",
      },
      {
        title: "Encrypted before it leaves",
        body: "The storage provider only ever sees ciphertext.",
      },
      {
        title: "A backup isn't done until a restore works",
        body: "The restore steps are written down and were tested before the job was considered finished.",
      },
      {
        title: "Narrow storage access",
        body: "The cloud credential can only touch files the backup created.",
      },
    ],
    media: [],
    stack: ["Bash", "GnuPG", "rclone", "MariaDB", "PostgreSQL", "cron"],
    links: [],
    code: "Infrastructure work, no code to link.",
    related: ["server-migration", "server-hardening"],
    schemaType: "CreativeWork",
  },
];
