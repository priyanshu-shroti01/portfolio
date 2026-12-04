import type { Diagram } from "@/data/types";

const TONE = {
  plain: "border-line bg-bg",
  accent: "border-accent bg-bg",
  dashed: "border-dashed border-line-strong bg-bg",
  muted: "border-line bg-raised text-ink-2",
} as const;

const COLS: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-3 lg:grid-cols-5",
};

/**
 * A layered architecture or flow diagram drawn in HTML, so it reads as text to
 * screen readers, follows the theme and reflows on phones. Layers run top to
 * bottom; the label between two layers says what passes from one to the next.
 */
export function ArchDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="not-prose">
      <div className="rounded-lg border border-line bg-surface p-4 sm:p-6">
        <p className="eyebrow">{diagram.title}</p>
        <ol className="mt-4 grid gap-0">
          {diagram.layers.map((layer, i) => (
            <li key={i}>
              {layer.label && <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">{layer.label}</p>}
              <ul className={`grid gap-2 ${COLS[Math.min(layer.nodes.length, 5)]}`}>
                {layer.nodes.map((node) => (
                  <li key={node.name} className={`rounded-md border px-3 py-2.5 ${TONE[node.tone ?? "plain"]}`}>
                    <span className="block text-[0.9rem] font-medium leading-snug text-ink">{node.name}</span>
                    {node.detail && (
                      <span className="mt-0.5 block font-mono text-[0.74rem] leading-relaxed text-ink-2">{node.detail}</span>
                    )}
                  </li>
                ))}
              </ul>
              {i < diagram.layers.length - 1 && (
                <p className="flex items-center gap-2 py-2.5 pl-3 font-mono text-[0.74rem] text-ink-3">
                  <span aria-hidden className="text-accent-ink">
                    ↓
                  </span>
                  {layer.arrow ?? <span className="sr-only">then</span>}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-2 text-sm text-ink-3">{diagram.caption}</figcaption>
    </figure>
  );
}
