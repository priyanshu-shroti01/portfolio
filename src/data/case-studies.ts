import type { CaseStudy } from "./types";

/**
 * Incidents I found and fixed, written up as short engineering notes.
 * Anonymized: no customer names, ids, amounts, hostnames, addresses or
 * upstream providers. No counts that a visitor can't check.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "forged-payment-callback",
    title: "A payment callback that would settle any invoice",
    dek: "A UPI gateway's callback took the payment status from the request itself. One crafted request could have marked an invoice paid. Now only the payment provider's own answer can.",
    when: "September 2026",
    date: "2026-09-17",
    area: ["Payments", "Security", "WHMCS"],
    projects: ["shroti-host", "upi-qr-auto-confirm"],
    symptom: [
      "An invoice on the billing portal showed as paid with no payment behind it. That one turned out to be a manual entry in the admin area, not an attack.",
      "But to rule out a forged payment I read the gateway's callback code line by line, and a forged payment was in fact possible.",
    ],
    cause: [
      "A payment callback has to be a public URL with no login: the provider calls it, not a person. This one read the payment status from the request body, and if the body said the transaction succeeded, it wrote the invoice as paid.",
      "Nothing checked a checksum or a signature. A customer can open a QR payment session for their own invoice, so anyone with an account could have settled an invoice with a single request.",
    ],
    fix: [
      "The callback no longer believes anything the request says about money. It treats the request as a hint, then asks the provider directly with a server-to-server status call, and only that answer can settle an invoice.",
      "The provider's answer must match the stored payment session, and the check fails closed when the order reference is missing.",
      "The callback now needs the session's token or order reference. A bare invoice number gets nowhere.",
    ],
    verified: [
      "The real payment flow (the payment page polling with its session token) uses a different path and kept working unchanged.",
      "The access logs showed no legitimate request had ever used the vulnerable path, so closing it could not break a real payment.",
      "I then checked every other gateway on the portal. The active ones confirm on chain or check a signature. Two deactivated ones had callbacks with no verification at all, and they are marked for removal.",
    ],
    prevention: [
      "The rule for every gateway I write or review: a callback is a notification, not proof. An invoice is settled only on a server-side confirmation or a verified signature.",
    ],
    diagram: {
      title: "Before and after",
      caption: "The fix moves the decision from the request to the provider.",
      layers: [
        {
          label: "Before",
          nodes: [
            { name: "Anyone", detail: "POST {invoice, status: success}" },
            { name: "Callback", detail: "trusts status from the body", tone: "dashed" },
            { name: "Invoice", detail: "marked paid" },
          ],
          arrow: "after the fix",
        },
        {
          label: "After",
          nodes: [
            { name: "Callback", detail: "needs session token or order ref" },
            { name: "Provider status API", detail: "server-to-server lookup", tone: "accent" },
            { name: "Invoice", detail: "paid only if the answer matches the session" },
          ],
        },
      ],
    },
    lesson: "A payment callback is a rumor until the provider confirms it.",
  },
  {
    slug: "webhook-remote-code-execution",
    title: "Remote code execution through a webhook parameter",
    dek: "The old WhatsApp service ran framework commands named in a public webhook request, before any authentication. I removed both paths and checked it on the live service.",
    when: "September 2026",
    date: "2026-09-19",
    area: ["Security", "Laravel", "WhatsApp"],
    projects: ["washroti"],
    symptom: [
      "Nobody reported this. I found it while reading the code of the old WhatsApp messaging service, which ran on a third-party Laravel codebase.",
    ],
    cause: [
      "The public webhook endpoint took a parameter from the request and passed it to Laravel's console command runner, before any authentication.",
      "A second path did the same with a field inside the webhook payload, and it needed nothing more than a known session id.",
      "Either way, anyone on the internet could run framework commands on the server.",
    ],
    fix: [
      "I removed both branches and made the methods that executed commands do nothing, keeping the files' ownership as it was so the app kept running.",
    ],
    verified: [
      "I sent the live service a request with the parameter set to a harmless command. It now falls through to the normal \"session not found\" answer and nothing runs.",
    ],
    prevention: [
      "An update from the vendor could bring the code back, so re-checking these paths is part of every update to that codebase.",
      "It is also one of the reasons I'm rebuilding WAShroti from scratch on code I own: tenant isolation in the database, signed webhooks, and a security review with every finding fixed before launch.",
    ],
    lesson: "Code you didn't write still runs with your server's permissions.",
  },
  {
    slug: "payment-currency-mismatch",
    title: "Pay in one currency, get credited in another",
    dek: "Two payment gateways could credit the wrong amount: one let a customer change the currency of a signed payment, the other booked rupees as dollars. Both now prove the currency, not just the amount.",
    when: "November 2026",
    date: "2026-11-13",
    area: ["Payments", "Security", "WHMCS"],
    projects: ["shroti-host"],
    symptom: [
      "A customer account carried a credit balance in US dollars that nobody could explain. It dated back to an older gateway module that had booked a rupee payment as dollars.",
      "That one wrong credit was reason enough to audit how every active gateway handles currency.",
    ],
    cause: [
      "Gateway one: the payment link was a plain form, so the customer could change its currency field. The processor then signed the payment honestly, and the callback credited the paid figure as rupees. Pay in a much weaker currency, and the same number lands on a rupee invoice.",
      "Gateway two, a crypto processor: WHMCS sends it the amount converted to rupees, but the callback credited that amount in the customer's own currency. A customer billed in dollars would have been credited the rupee figure as dollars, many times what they paid.",
    ],
    fix: [
      "Gateway one: the callback now requires the currency to be rupees in both the check and the payment step, compares the signature in constant time, rejects a transaction id it has already seen for that gateway, and refuses invoices that are no longer open.",
      "I chose not to sign the payment form itself: the processor rejects a reused signature, so a customer retrying the same invoice would have been locked out. Checking the currency in the callback closes the hole without that cost.",
      "Gateway two: the callback converts the paid currency into the customer's currency with WHMCS's own conversion before crediting.",
    ],
    verified: [
      "Test callbacks with the wrong currency are refused and logged, with nothing credited.",
      "Historic payments through the third gateway, an encoded module I can't read, were all credited in the right currency.",
      "The crypto processor had never taken a payment, so nothing had been over-credited. Its fixed path is checked in code and with test callbacks, but hasn't seen a real payment yet.",
      "The old wrong credit was removed.",
    ],
    prevention: [
      "Every gateway now gets the same checklist: currency, amount, signature, duplicate transaction, invoice still open.",
    ],
    lesson: "A callback has to prove the currency as well as the amount.",
  },
  {
    slug: "cpanel-plugin-root-escalations",
    title: "Two root escalations in my own cPanel plugin",
    dek: "A review of my plugin's first release found two ways for a hosting account to become root through its repair helper. I reproduced both in a container, fixed them, and made the attacks part of CI.",
    when: "December 2026",
    date: "2026-12-04",
    area: ["Security", "Linux", "cPanel"],
    projects: ["cpanel-repair"],
    symptom: [
      "Before calling the plugin finished, I reviewed its first release with one assumption: the account using it is hostile, and it controls every file in its home directory while the root helper runs.",
      "Under that assumption, two paths led to root.",
    ],
    cause: [
      "A file written into the account's home: the helper read its job from a folder inside the account's home and wrote its result file back there. Root followed a link while writing it, so an account could point that file at a system file and take it over.",
      "Check, then use by path: the helper checked a path and then changed its owner or mode by the same path. Swapping a folder for a link between the check and the change redirected the change to a file outside the account. This is the classic time-of-check to time-of-use race.",
    ],
    fix: [
      "No shared files at all: the job goes in on stdin and the result comes out on stdout. The sudo rule names one exact command line, so sudo refuses any extra argument, and the helper only accepts real cPanel accounts.",
      "The helper walks each path one folder at a time, comparing device and inode after every step. Ownership changes use lchown(), which never follows a link. Modes are changed while running as the account's own user, so the kernel refuses any file the account doesn't own. Files with more than one hard link are refused, and the helper won't run unless the kernel's hard-link protection is on.",
    ],
    verified: [
      "I reproduced both attacks in a container before fixing them, then ran them again against the fix.",
      "A container test now installs the plugin on AlmaLinux with real sudo and, as the account, tries helper arguments, path tricks, both swap races and hard links, then checks the system's password files are unchanged.",
      "It then runs a full scan and repair and checks that exactly the planted problems were fixed and cPanel's own layout was left alone. A later install on a live cPanel server, with a test account, found a session bug and some interface fixes, also fixed.",
    ],
    prevention: [
      "The attack suite runs in CI on every push and pull request.",
      "The threat model is written down in the repo's security notes, and any change to the helper or the sudo rule has to explain itself against it.",
      "Before every call the app checks that the helper is root-owned and not writable by anyone else, and the app and the helper validate independently.",
    ],
    diagram: {
      title: "Where root is allowed to act",
      caption: "After the fix, nothing passes between the account and root through the account's files.",
      layers: [
        { nodes: [{ name: "Account user", detail: "controls every file in its home" }], arrow: "job on stdin" },
        { nodes: [{ name: "sudo", detail: "one exact command, no extra arguments", tone: "dashed" }], arrow: "runs the helper as root" },
        { nodes: [{ name: "Root helper", detail: "folder-by-folder walk · lchown · modes as the account · no hard links", tone: "accent" }], arrow: "result on stdout" },
        { nodes: [{ name: "Audit logs", detail: "account log + root-owned log" }] },
      ],
    },
    lesson: "When root works on files a user controls, assume the user is changing them while you watch.",
  },
  {
    slug: "registrar-module-slow-pages",
    title: "Every portal page waiting ten seconds on a registrar module",
    dek: "Customers said the billing portal was slow. The cause was a domain registrar module calling its API on every page from a server address the API didn't accept yet. It now fails fast.",
    when: "December 2026",
    date: "2026-12-03",
    area: ["Performance", "WHMCS", "PHP"],
    projects: ["shroti-host", "whmcs-on-php-8-3"],
    symptom: [
      "Customers complained that the client portal was slow. The home page took about ten seconds before the first byte, and it did so at the origin too, so the network and the CDN were not to blame.",
    ],
    cause: [
      "PHP-FPM's slow log keeps a stack trace for every slow request. Those traces all ended in the same place: hooks that a domain registrar module adds to the sidebar and footer of every client page.",
      "Each of those hooks logged in to the registrar's API. After the move to a new server, the API was not accepting connections from the new address yet, so every page waited for the connection to time out, saved no token, and did the same again on the next page.",
      "An earlier fix had made my own registrar calls fail fast. It didn't cover the module's own hooks.",
    ],
    fix: [
      "One check at the top of the module's API call path: if a cached health probe says the API is unreachable, the call returns at once instead of waiting.",
      "The probe result is cached for five minutes and refreshed by a background job, so no visitor ever waits on the probe itself.",
    ],
    verified: [
      "The home page went back to the time WHMCS itself needs to build it, and the slow log went quiet.",
      "I also checked the other slow paths I could find. They run per action, not on every page, and their time is network distance to other services, which a code change on the portal can't remove.",
    ],
    prevention: [
      "The patch lives in a third-party module that an update would overwrite, so it's on the checklist for module updates.",
      "The lasting fix is on the registrar's side: allow-listing the new server address.",
    ],
    diagram: {
      title: "One client page, before and after",
      caption: "The health probe runs in the background; pages only read its cached answer.",
      layers: [
        { nodes: [{ name: "Client page" }, { name: "Registrar hooks", detail: "sidebar and footer, every page" }], arrow: "call the registrar API" },
        {
          nodes: [
            { name: "Before", detail: "connect, wait for the timeout, no token, repeat next page", tone: "dashed" },
            { name: "After", detail: "cached probe says down → return at once", tone: "accent" },
          ],
        },
      ],
    },
    lesson: "A third-party hook that runs on every page is part of your critical path.",
  },
  {
    slug: "whois-hang-php-workers",
    title: "A WHOIS lookup that hung and took every PHP worker with it",
    dek: "The portal went down again and again for weeks. One slow WHOIS server, a small worker pool and PHP's session lock added up to an outage. I fixed the pool, the timeouts and the lookups themselves.",
    when: "September 2026",
    date: "2026-09-14",
    area: ["Reliability", "PHP-FPM", "WHMCS"],
    projects: ["shroti-host", "whmcs-on-php-8-3"],
    symptom: [
      "The billing portal kept going down for minutes at a time, for weeks. Each time, PHP-FPM logged that the pool had reached its maximum number of workers.",
    ],
    cause: [
      "A customer's domain search asked a registry's WHOIS server on port 43. That server sometimes accepted the connection and then never answered.",
      "Each retry waited on the same hanging lookup while holding the visitor's PHP session lock, so requests queued behind each other until every worker in a small pool was stuck.",
      "Two things made it worse. WHMCS shipped dead WHOIS hostnames for .in and .co, so every .in search failed, and .in is the main market. And the marketing site's domain links pre-filled a search, so every crawler that followed them ran a live WHOIS lookup.",
    ],
    fix: [
      "A larger pool that recycles workers, with a hard limit on how long one request can run.",
      "Socket and API timeouts short enough that a hanging lookup gives up instead of holding a worker, including the registrar module's own client.",
      "OPcache back on for the site: it had been switched off.",
      "WHOIS servers for the affected TLDs taken from IANA, each checked by hand against a registered and an unregistered domain, and written to WHMCS's override file, which survives updates.",
      "The marketing site's links no longer pre-fill a search and are marked nofollow, and the portal got a robots.txt that keeps crawlers out of the cart and the domain checker.",
    ],
    verified: [
      "The pool's error log stays quiet.",
      "Searches for registered and free names return the right answer through WHMCS's own domain lookup API, and the marketing site's checker agrees with the portal.",
    ],
    prevention: [
      "Saving PHP settings in the control panel can silently put old values back, so the settings are documented with a one-line check.",
      "Later I extended the same verified lookups to every TLD the portal sells. Where a registry gives no reliable answer, the result is \"unknown\" and shown as taken, never as available.",
    ],
    lesson: "Every network call needs a timeout shorter than the patience of the worker pool.",
  },
  {
    slug: "server-move-and-routing-outage",
    title: "Moving the whole stack to a new server, then losing the routes",
    dek: "I moved hosting, billing, the AI console and their databases to a new server. A restore missed things a checklist has to catch, and the next morning the new host's upstream routing failed. A Cloudflare Tunnel kept the sites up.",
    when: "November and December 2026",
    date: "2026-12-01",
    area: ["Infrastructure", "Migration", "Networking"],
    projects: ["server-migration", "shroti-host"],
    symptom: [
      "The move itself was a control panel restore plus my own cutover scripts. That night, things broke that a restore doesn't cover.",
      "The next morning, outbound connections from the new server to GitHub, Vercel and a payment provider started timing out. Then most of the world couldn't reach the server either, while a few networks still could.",
    ],
    cause: [
      "The restore copied systemd unit files but not their drop-in overrides, some shared libraries, logrotate rules, service users or the brute-force protection. The server clock moved from UTC to IST, so cron lines written for UTC fired five and a half hours early. And the restore rewrote the nameservers in every DNS zone to defaults that didn't resolve.",
      "A database catch-up script synced rows with REPLACE, which deletes and re-inserts. With foreign-key checks on, each delete cascaded and removed child rows in the WhatsApp app's database.",
      "The routing failure was upstream: traceroutes died a few hops out, and no local firewall rule was involved. Putting Cloudflare's proxy in front made it worse, because Cloudflare's edges in other cities couldn't reach the server either. I turned the proxy off again within minutes.",
    ],
    fix: [
      "For the move: I fixed each missing piece, pointed every zone back at the right nameservers, and restored the references the cascade had broken. The catch-up script is marked never to be run again as it is.",
      "For the outage: a Cloudflare Tunnel. The server dials out to Cloudflare locations it could still reach, and the web hostnames point at the tunnel, so visitors no longer need a route to the server at all.",
      "Apache restores each visitor's real address from the tunnel headers, so WHMCS's logs still show who did what, which the payment investigations depend on.",
    ],
    verified: [
      "HTTP checks from locations around the world went from mostly failing to all returning 200.",
      "Payment provider callbacks reached the billing portal through the tunnel without being challenged, and visitor addresses were logged correctly.",
    ],
    prevention: [
      "When the provider fixed its routing, I kept the tunnel as a guard against a repeat, with the rollback written down.",
      "The migration checklist now covers drop-ins, service users, log rules, security tools, the timezone and foreign-key-safe data sync.",
      "The tunnel doesn't cover mail or customer sites on their own domains. Those still depend on the provider's routing, and I say so.",
    ],
    diagram: {
      title: "Reaching the server during the outage",
      caption: "Outbound connections from the server to Cloudflare still worked, so the tunnel turned them into the way in.",
      layers: [
        { nodes: [{ name: "Visitors worldwide" }], arrow: "HTTPS to the public hostnames" },
        { nodes: [{ name: "Cloudflare edge", detail: "proxied hostnames" }], arrow: "inside the tunnel" },
        { nodes: [{ name: "cloudflared on the server", detail: "outbound connection, kept open", tone: "accent" }], arrow: "local HTTPS" },
        { nodes: [{ name: "Apache", detail: "real visitor IP restored" }, { name: "Portal, console, sites" }] },
      ],
    },
    lesson: "A restore copies data, not the decisions around it.",
  },
  {
    slug: "wrong-customer-identity",
    title: "Two ways a customer could become someone else",
    dek: "A login-notice hook emailed customers about other customers' logins, and after a WHMCS upgrade a WhatsApp login signed people in as the wrong user. Both came from treating one kind of id as another.",
    when: "September to November 2026",
    date: "2026-11-22",
    area: ["Security", "WHMCS", "Identity"],
    projects: ["whatsapp-manager", "whmcs-on-php-8-3"],
    symptom: [
      "First: a sweep of the portal's activity log showed that most entries for one day were errors from a third-party hook that emails customers when someone logs in.",
      "Second, two months later: customers weren't seeing the WhatsApp verification banner in my own module.",
    ],
    cause: [
      "The login-notice hook passed the id of the person who logged in to an email API that expects the id of the customer account. WHMCS keeps those in different tables, and the numbers don't line up. Most calls failed outright. Some succeeded, and told one customer about another customer's login, with its address.",
      "After the upgrade to WHMCS 9, a call that used to return a customer account's owner returned a user model instead, so asking for its first record returned the first user in the whole system: my own login. Every customer looked like a sub-user, so the banner never showed and verification was refused. Worse, the WhatsApp login signed customers in as that first user.",
    ],
    fix: [
      "The hook now looks up the customer account through WHMCS's users-to-clients table and reads names from the customer record.",
      "My module reads the owner straight from the same table, with the owner flag set, in both the module functions and the login controller.",
    ],
    verified: [
      "The new owner lookup was checked against every customer account on the portal, with no mismatches, and the module's tests pass.",
      "An audit of the affected login window found no changes to the first user's account: no password or email changes.",
    ],
    prevention: [
      "Identity lookups are explicit queries now, never a helper whose return type can change under an upgrade.",
      "After a framework upgrade, every path that decides who someone is gets re-tested, not just the pages that error.",
    ],
    lesson: "When two kinds of id are both integers, the type system won't tell you which one you passed.",
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
