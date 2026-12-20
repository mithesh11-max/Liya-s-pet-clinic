import { site } from '../../data/site';
import { Icon } from './Icon';
import { cn } from '../../lib/utils';

interface MapEmbedProps {
  className?: string;
  /** Height classes for the iframe. */
  heightClassName?: string;
  /** Set true when the parent controls a fixed height. */
  fill?: boolean;
  title?: string;
}

/** Google Maps embed for the clinic's verified business listing. */
export function MapEmbed({
  className,
  heightClassName = 'h-[300px] sm:h-[360px]',
  fill = false,
  title = "Google Map showing Liya's Animal & Bird Clinic in Kothanur, Bengaluru",
}: MapEmbedProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-[2rem] border border-midnight/10 bg-dawn-100 p-2 shadow-clay',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/70" aria-hidden="true" />
      <div
        className={cn(
          'relative min-h-[300px] w-full grow overflow-hidden rounded-[1.55rem] bg-dawn-50',
          fill ? 'h-full min-h-[320px]' : heightClassName,
        )}
      >
        <iframe
          title={title}
          src={site.maps.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-full w-full border-0"
        />
      </div>
      <div className="relative flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-2.5">
        <a
          href={site.maps.place}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-midnight px-4 py-2 text-xs font-extrabold text-pear shadow-clay-sm transition-colors hover:bg-midnight-600"
        >
          <Icon name="MapPin" size={14} strokeWidth={2.6} />
          Open in Google Maps
          <Icon
            name="ArrowUpRight"
            size={14}
            strokeWidth={2.6}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
        <a
          href={site.maps.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full border border-midnight/12 bg-white/75 px-3.5 py-2 text-xs font-extrabold text-midnight transition-colors hover:bg-white"
        >
          <Icon name="Navigation" size={13} strokeWidth={2.6} className="text-logo" />
          Directions
          <Icon
            name="ArrowUpRight"
            size={13}
            strokeWidth={2.6}
            className="text-midnight/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-midnight"
          />
        </a>
      </div>
    </div>
  );
}
