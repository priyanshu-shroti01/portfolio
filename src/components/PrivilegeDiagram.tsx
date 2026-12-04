/**
 * How the cPanel repair plugin splits privilege, drawn from its README and
 * docs/SECURITY.md: the UI and scan run as the account user; fixes that need
 * root go through one helper behind a sudo rule for a single exact command.
 */
export function PrivilegeDiagram() {
  const step = "rounded-md border border-line bg-bg px-3 py-2.5";
  return (
    <figure>
      <div className="rounded-lg border border-line bg-surface p-4 sm:p-6">
        <p className="eyebrow">Privilege boundary</p>
        <ol className="mt-4 grid gap-3 font-mono text-[0.8rem] leading-relaxed text-ink-2">
          <li className={step}>
            <span className="text-ink">cPanel UI and scan</span>
            <br />
            runs as the account user, inside /home/&lt;user&gt; only
          </li>
          <li aria-hidden className="pl-4 text-ink-3">
            ↓ repair request: flagged entries only
          </li>
          <li className={`${step} border-dashed`}>
            <span className="text-ink">scoped sudo rule</span>
            <br />
            one exact command, job on stdin, never a shell
          </li>
          <li aria-hidden className="pl-4 text-ink-3">
            ↓
          </li>
          <li className={`${step} border-accent`}>
            <span className="text-ink">root helper</span>
            <br />
            walks folder by folder · never follows a link · account&apos;s own uid · cPanel groups kept
          </li>
          <li aria-hidden className="pl-4 text-ink-3">
            ↓
          </li>
          <li className={step}>
            <span className="text-ink">audit trail</span>
            <br />
            account log + root-owned log
          </li>
        </ol>
      </div>
      <figcaption className="mt-2 text-sm text-ink-3">How the plugin splits privilege, from its security notes.</figcaption>
    </figure>
  );
}
