import Image from "next/image";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  /** Text shown in the mock address bar (kept honest — a route, not a fake domain). */
  frameUrl: string;
  className?: string;
};

/**
 * Browser-chrome mockup with a desktop screenshot and an overlapping phone
 * preview. Screenshots are real captures of the live concept routes.
 */
export function BrowserFrame({
  desktopSrc,
  mobileSrc,
  alt,
  frameUrl,
  className,
}: BrowserFrameProps) {
  return (
    <div className={cn("group relative", className)}>
      {/* Desktop browser frame */}
      <div className="overflow-hidden rounded-2xl border border-surface-border bg-base-800 shadow-card transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <div className="flex items-center gap-2 border-b border-surface-border bg-base-700/60 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
          <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[10px] text-ink-faint sm:text-[11px]">
            {frameUrl}
          </span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image
            src={desktopSrc}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>

      {/* Overlapping phone preview */}
      <div className="absolute -bottom-6 right-3 w-[24%] min-w-[76px] max-w-[120px] overflow-hidden rounded-xl border-2 border-base-600 bg-base-800 shadow-card transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:-bottom-8 sm:right-5">
        <div className="relative aspect-[390/770]">
          <Image
            src={mobileSrc}
            alt={`${alt} — mobile view`}
            fill
            sizes="120px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
