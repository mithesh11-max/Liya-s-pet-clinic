import { cn } from '../../lib/utils';

/**
 * Official Liya's Animal & Bird Clinic logo image (supplied brand mark).
 */
export function LogoMark({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <img
      src="/images/liyas-animal-bird-clinic-logo.png"
      width={512}
      height={512}
      alt={decorative ? '' : "Liya's Animal & Bird Clinic logo"}
      aria-hidden={decorative || undefined}
      decoding="async"
      className={cn('block object-contain', className)}
    />
  );
}

export function Logo({
  className,
  light = false,
  markClassName,
}: {
  className?: string;
  light?: boolean;
  markClassName?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-3', light ? 'text-pear' : 'text-midnight', className)}>
      <LogoMark
        decorative
        className={cn('h-11 w-11 shrink-0 drop-shadow-[0_6px_10px_rgba(8,31,92,0.18)]', markClassName)}
      />
      <span className="flex min-w-0 flex-col">
        <span className="font-editorial text-[1.4rem] font-bold leading-[0.88] tracking-[-0.02em]">
          Liya&rsquo;s
        </span>
        <span className="mt-1 text-[0.54rem] font-extrabold uppercase leading-none tracking-[0.19em] opacity-75">
          Animal &amp; Bird Clinic
        </span>
      </span>
    </span>
  );
}
