interface LiveProjectButtonProps {
  href?: string;
  className?: string;
}

export default function LiveProjectButton({ href, className }: LiveProjectButtonProps) {
  const classes = `inline-block rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 ${className ?? ''}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        Live Project
      </a>
    );
  }

  return (
    <span className={`${classes} cursor-not-allowed opacity-50`} title="Not publicly deployed yet">
      Live Project
    </span>
  );
}
