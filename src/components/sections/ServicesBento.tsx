import { Link } from 'react-router-dom';
import { EditorialServiceStage } from '../ui/PetPhoto';
import { ClayButton } from '../ui/ClayButton';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { TiltCard } from '../ui/TiltCard';
import { services, type ServiceCard, type ServiceSceneName } from '../../data/services';
import { whatsappUrl } from '../../data/site';
import { cn } from '../../lib/utils';

type CardTheme = 'light' | 'dawn' | 'dark';

const cardTheme: Record<CardTheme, { card: string; chip: string; summary: string; desc: string; cta: string; arrow: string; divider: string }> = {
  light: {
    card: 'border-white/75 bg-gradient-to-br from-white/92 via-pear-50/95 to-pear-100/85 text-midnight shadow-clay',
    chip: 'border-midnight/10 bg-white/70 text-midnight/70',
    summary: 'text-midnight/85',
    desc: 'text-midnight/62',
    cta: 'text-midnight',
    arrow: 'bg-midnight text-pear shadow-[0_4px_0_#051540]',
    divider: 'border-midnight/10',
  },
  dawn: {
    card: 'border-white/75 bg-gradient-to-br from-white/88 via-dawn-100/92 to-dawn-200/80 text-midnight shadow-clay',
    chip: 'border-midnight/10 bg-white/70 text-midnight/70',
    summary: 'text-midnight/85',
    desc: 'text-midnight/62',
    cta: 'text-midnight',
    arrow: 'bg-midnight text-pear shadow-[0_4px_0_#051540]',
    divider: 'border-midnight/10',
  },
  dark: {
    card: 'border-white/12 bg-[radial-gradient(125%_125%_at_15%_0%,#1B4190_0%,#0C2A66_46%,#081F5C_100%)] text-pear shadow-clay-lg',
    chip: 'border-pear/15 bg-white/[0.08] text-pear/80',
    summary: 'text-pear/90',
    desc: 'text-pear/65',
    cta: 'text-pear',
    arrow: 'bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]',
    divider: 'border-pear/12',
  },
};

interface BentoConfig {
  span: string;
  theme: CardTheme;
  aspectClass?: string;
  featured?: boolean;
}

const bento: Record<string, BentoConfig> = {
  consultation: { span: 'md:col-span-2 lg:col-span-7', theme: 'light', aspectClass: 'aspect-[16/10] sm:aspect-[16/8.2] lg:aspect-[16/8]' },
  'avian-exotic': { span: 'md:col-span-2 lg:col-span-5', theme: 'dark', aspectClass: 'aspect-[16/9] sm:aspect-[16/7.4] lg:aspect-[16/9.4]', featured: true },
  grooming: { span: 'md:col-span-1 lg:col-span-4', theme: 'dawn' },
  vaccination: { span: 'md:col-span-1 lg:col-span-4', theme: 'light' },
  diagnostics: { span: 'md:col-span-2 lg:col-span-4', theme: 'dawn', aspectClass: 'aspect-[16/10] lg:aspect-[16/10]' },
  pharmacy: { span: 'md:col-span-1 lg:col-span-5', theme: 'light', aspectClass: 'aspect-[16/10] sm:aspect-[16/9]' },
  boarding: { span: 'md:col-span-1 lg:col-span-7', theme: 'dark', aspectClass: 'aspect-[16/10] sm:aspect-[16/8.2] lg:aspect-[16/8]' },
};

function ServiceBentoCard({ service, index }: { service: ServiceCard; index: number }) {
  const config = bento[service.id] ?? { span: 'lg:col-span-4', theme: 'light' as CardTheme };
  const theme = cardTheme[config.theme];

  return (
    <Reveal delay={(index % 3) * 0.06} className={cn('h-full', config.span)}>
      <TiltCard as="article" className="h-full rounded-[2.1rem]" innerClassName="h-full" maxTilt={5}>
        <Link
          to={service.href}
          className={cn(
            'relative flex h-full flex-col overflow-hidden rounded-[2.1rem] border p-3.5 backdrop-blur-sm transition-shadow duration-500 sm:p-4',
            theme.card,
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-70"
          />

          {/* Editorial photography stage */}
          <div className="relative shrink-0">
            <EditorialServiceStage
              scene={service.scene as ServiceSceneName}
              aspectClass={config.aspectClass}
              className="rounded-[1.65rem]"
            />
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-[0.95rem] border border-white/50 bg-white/90 text-midnight shadow-clay-sm backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110"
            >
              <Icon name={service.icon} size={19} strokeWidth={2.4} />
            </span>
            <span
              className={cn(
                'absolute right-3.5 top-3.5 z-30 max-w-[calc(100%-4.75rem)] truncate rounded-full border px-2.5 py-1 text-[0.64rem] font-extrabold uppercase tracking-[0.13em] backdrop-blur-md',
                config.theme === 'dark'
                  ? 'border-white/15 bg-midnight/55 text-pear/85'
                  : 'border-white/60 bg-white/75 text-midnight/70',
              )}
            >
              {service.tag}
            </span>
          </div>

          {/* Copy */}
          <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-5 sm:px-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-[0.78rem] font-extrabold tracking-[0.18em] opacity-45">
                {service.number}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-current opacity-20" />
            </div>
            <h3
              className={cn(
                'mt-2 font-display font-bold leading-[1.08] tracking-[-0.012em]',
                config.featured ? 'text-[1.6rem] sm:text-[1.85rem]' : 'text-[1.38rem] sm:text-[1.5rem]',
              )}
            >
              {service.title}
            </h3>
            <p className={cn('mt-2 text-[0.94rem] font-bold leading-snug', theme.summary)}>{service.summary}</p>
            <p className={cn('mt-2 text-[0.87rem] font-semibold leading-relaxed', theme.desc)}>
              {service.description}
            </p>

            <div className={cn('mt-5 flex items-center justify-between gap-3 border-t pt-4', theme.divider)}>
              <span className={cn('font-display text-[0.95rem] font-bold', theme.cta)}>{service.cta}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 group-hover:scale-105',
                  theme.arrow,
                )}
              >
                <Icon name="ArrowRight" size={16} strokeWidth={2.6} />
              </span>
            </div>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  );
}

export function ServicesBento() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/70 to-pear" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-24 -z-10 h-80 w-80 rounded-full bg-dawn-200/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-24 -z-10 h-80 w-80 rounded-full bg-pear-200/80 blur-3xl" />

      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="What we do"
            title={
              <>
                From tail wags to <br className="hidden sm:block" />
                wing flaps.
              </>
            }
            description="Thoughtful veterinary care under one roof — for the everyday checkup, the preventive plan and the unusual little patient."
            className="max-w-2xl"
          />
          <Reveal delay={0.18} className="shrink-0">
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 rounded-full border border-midnight/10 bg-white/65 py-2 pl-5 pr-2 font-display text-[0.92rem] font-bold text-midnight shadow-clay-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90"
            >
              All services &amp; care
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight text-pear transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1">
                <Icon name="ArrowRight" size={16} strokeWidth={2.6} />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          {services.map((service, index) => (
            <ServiceBentoCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div className="clay-card flex flex-col items-start gap-4 rounded-[1.8rem] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]">
                <Icon name="MessageCircle" size={20} strokeWidth={2.4} />
              </span>
              <div>
                <p className="font-display text-[1.05rem] font-bold leading-tight text-midnight">
                  Not sure what your little one needs?
                </p>
                <p className="mt-1 text-[0.88rem] font-semibold leading-relaxed text-midnight/62">
                  Tell us what you&rsquo;ve noticed and we&rsquo;ll point you to the right service — or the right
                  next step.
                </p>
              </div>
            </div>
            <ClayButton href={whatsappUrl()} variant="primary" size="sm" icon="MessageCircle" className="shrink-0">
              Ask the clinic
            </ClayButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
