/** Engineering decisions that repeat across the projects, with where each one runs. */
export const PRINCIPLES: { rule: string; detail: string; where: string[] }[] = [
  {
    rule: "A person approves what can't be undone",
    detail:
      "Money, bulk messages, deletions and security changes wait for a human, and the approval is bound to a hash of exactly what was approved.",
    where: ["ai-operations-console", "video-studio"],
  },
  {
    rule: "Agents get tools, not a shell",
    detail: "Models choose from a fixed catalog of validated actions. Nothing an agent writes is ever run as a command.",
    where: ["ai-operations-console", "voice-agent"],
  },
  {
    rule: "Money is credited on proof",
    detail:
      "A callback is a hint, not evidence. UPI payments are confirmed with the provider, crypto on chain, and every gateway checks the currency as well as the amount.",
    where: ["upi-qr-auto-confirm", "crypto-pay"],
  },
  {
    rule: "Signed, not trusted",
    detail: "Licenses are Ed25519-signed and bound to one install. Webhooks and provisioning calls are HMAC-signed with a time window and single-use nonces.",
    where: ["license-server", "washroti"],
  },
  {
    rule: "Isolation lives in the lowest layer",
    detail: "Tenant isolation is row-level security in Postgres, not a WHERE clause someone might forget. Root work goes through one helper that trusts nothing the user controls.",
    where: ["washroti", "cpanel-repair"],
  },
  {
    rule: "A deploy proves itself before it takes traffic",
    detail: "Blue/green deploys behind a smoke gate, with an automatic rollback and a guard that refuses to drop the live commit.",
    where: ["ai-operations-console", "shroti-host"],
  },
  {
    rule: "Every network call has a timeout and a breaker",
    detail: "One slow dependency should cost one request, not the whole service. Outages pause work instead of failing it.",
    where: ["whatsapp-manager", "claude-fleet"],
  },
];
