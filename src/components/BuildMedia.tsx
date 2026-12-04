import Image from "next/image";
import type { BuildMedia as Media } from "@/data/builds";

function Frame({ address, children }: { address?: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      {address && (
        <div className="flex h-8 items-center border-b border-line px-3">
          <span className="truncate font-mono text-[0.7rem] text-ink-3">{address}</span>
        </div>
      )}
      {children}
    </div>
  );
}

export function BuildMedia({ media, sizes }: { media: Media; sizes: string }) {
  if (media.kind === "loop") {
    return (
      <figure>
        <div className="overflow-hidden rounded-lg border border-line bg-black">
          <picture>
            <source srcSet={media.still} media="(prefers-reduced-motion: reduce)" />
            {/* Plain img: animated WebP, and next/image would serve it unoptimized anyway. */}
            <img
              src={media.src}
              width={media.width}
              height={media.height}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </picture>
        </div>
        {media.caption && <figcaption className="mt-2 text-sm text-ink-3">{media.caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure>
      <Frame address={media.frame}>
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={media.alt}
          sizes={sizes}
          className="block h-auto w-full"
        />
      </Frame>
      {media.caption && <figcaption className="mt-2 text-sm text-ink-3">{media.caption}</figcaption>}
    </figure>
  );
}
