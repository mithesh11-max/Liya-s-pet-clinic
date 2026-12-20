import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Seo } from '../components/ui/Seo';
import { ClayButton } from '../components/ui/ClayButton';
import { PetVisual } from '../components/ui/PetPhoto';
import { FloatDecor } from '../components/ui/Decor';
import { Icon } from '../components/ui/Icon';
import { whatsappUrl } from '../data/site';
import { bouncySpring, softSpring } from '../lib/motion';
import { cssVars } from '../lib/utils';

const helpfulLinks = [
  { label: 'Home', to: '/', icon: 'Heart' as const, text: 'Back to the beginning' },
  { label: 'Services', to: '/services', icon: 'Stethoscope' as const, text: 'Explore all seven services' },
  { label: 'Location', to: '/location/kothanur-bengaluru', icon: 'MapPin' as const, text: 'Find us near Hennur Road' },
  { label: 'Contact', to: '/contact', icon: 'Phone' as const, text: 'Call, WhatsApp or email' },
];

export function NotFoundPage() {
  return (
    <>
      <Seo page="notFound" path="/404" noindex />

      <section className="relative isolate overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(110%_90%_at_85%_5%,rgba(208,227,255,0.95)_0%,rgba(242,240,222,0)_58%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-dot-grid opacity-30 [mask-image:radial-gradient(72%_64%_at_45%_45%,black,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-24 -z-10 h-[30rem] w-[30rem]">
          <div className="animate-blob h-full w-full rounded-full bg-dawn/80" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 -z-10 h-[24rem] w-[24rem]">
          <div className="animate-blob-slow h-full w-full rounded-full bg-pear-200/85" />
        </div>

        <FloatDecor type="heart" animation="drift" delay={0.3} className="left-[6%] top-[24%] hidden w-8 text-[#E08E86]/70 lg:block" />
        <FloatDecor type="bone" animation="drift" delay={0.8} className="right-[6%] top-[18%] hidden w-10 -rotate-12 text-midnight/12 lg:block" />
        <FloatDecor type="paw" animation="drift" delay={1.1} className="left-[12%] bottom-[14%] hidden w-8 rotate-12 text-midnight/12 md:block" />
        <FloatDecor type="star" animation="twinkle" className="right-[10%] bottom-[20%] hidden w-6 text-midnight/25 md:block" delay={0.4} />

        <div className="container-page relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
            {/* Copy */}
            <div className="text-center lg:text-left">
              <motion.p
                data-reveal
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...softSpring, delay: 0.1 }}
                className="eyebrow justify-center text-midnight/60 lg:justify-start"
              >
                <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-logo" />
                404 · Page not found
              </motion.p>

              <motion.p
                data-reveal
                initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ ...bouncySpring, delay: 0.16 }}
                className="mt-5 font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.03em] text-midnight sm:text-[7rem]"
              >
                4<span className="text-logo">0</span>4
              </motion.p>

              <motion.h1
                data-reveal
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...softSpring, delay: 0.22 }}
                className="heading-xl mt-3 text-balance text-midnight"
              >
                Oh, paws! This page has wandered off.
              </motion.h1>

              <motion.p
                data-reveal
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...softSpring, delay: 0.3 }}
                className="body-lg mx-auto mt-5 max-w-xl text-pretty text-midnight/70 lg:mx-0"
              >
                We sniffed around but couldn&rsquo;t find the page you were looking for. It may have moved, or the
                link may be a little sleepy. Let&rsquo;s get you back to something helpful.
              </motion.p>

              <motion.div
                data-reveal
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...softSpring, delay: 0.38 }}
                className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <ClayButton to="/" size="lg" icon="Heart" arrow>
                  Back to home
                </ClayButton>
                <ClayButton href={whatsappUrl("Hello Liya's Animal & Bird Clinic! I was looking for something on your website and couldn't find it.")} variant="outline" size="lg" icon="MessageCircle">
                  Ask the clinic
                </ClayButton>
              </motion.div>
            </div>

            {/* Clay scene */}
            <motion.div
              data-reveal
              initial={{ opacity: 0, y: 34, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...bouncySpring, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[31rem]"
            >
              <div className="relative aspect-[5/4.3] w-full">
                <div className="animate-blob absolute inset-x-[4%] bottom-[6%] top-[4%] rounded-[48%_52%_46%_54%/45%_46%_54%_55%] border border-white/75 bg-gradient-to-br from-dawn-100 via-dawn-200/90 to-pear-100 shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_40px_70px_-38px_rgba(8,31,92,0.45)]" />
                <span aria-hidden="true" className="absolute left-[12%] top-[10%] h-20 w-20 rounded-full bg-white/60 blur-[1px]" />

                <div className="absolute inset-x-0 bottom-0 flex h-[88%] items-end justify-center gap-1 px-4">
                  <div className="h-[78%] w-auto shrink-0">
                    <PetVisual character="rabbit" decorative />
                  </div>
                  <div className="h-[96%] w-auto shrink-0">
                    <PetVisual character="goldenPuppy" decorative />
                  </div>
                  <div className="h-[86%] w-auto shrink-0">
                    <PetVisual character="cockatiel" decorative />
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.4, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: -4 }}
                  transition={{ ...bouncySpring, delay: 0.6 }}
                  className="absolute left-[6%] top-[8%] z-30"
                >
                  <div className="animate-float rounded-[1.3rem] rounded-bl-[0.4rem] border border-white/85 bg-white/95 px-3.5 py-2 font-display text-[0.82rem] font-bold text-midnight shadow-clay-sm" style={cssVars({ '--float-duration': '4.8s', '--float-y': '-5px' })}>
                    Where did it go?
                  </div>
                </motion.div>

                <FloatDecor type="heart" animation="drift" delay={0.2} className="absolute right-[4%] top-[2%] z-30 w-7 text-[#E08E86]" />
                <FloatDecor type="paw" animation="drift" delay={0.6} className="absolute right-[8%] bottom-[10%] z-30 w-7 rotate-12 text-midnight/20" />
                <FloatDecor type="star" animation="twinkle" delay={0.4} className="absolute left-[1%] top-[32%] z-30 w-6 text-midnight/35" />
              </div>
            </motion.div>
          </div>

          {/* Helpful links */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...softSpring, delay: 0.5 }}
            className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          >
            {helpfulLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className="group clay-card flex items-center gap-3.5 rounded-[1.7rem] p-4 transition-transform duration-300 hover:-translate-y-1"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 ${
                    index % 2 === 0 ? 'bg-midnight text-pear shadow-[0_4px_0_#051540]' : 'bg-dawn-200 text-midnight shadow-[0_4px_0_#8FB8F2]'
                  }`}
                  aria-hidden="true"
                >
                  <Icon name={link.icon} size={20} strokeWidth={2.4} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[1.02rem] font-bold leading-tight text-midnight">{link.label}</span>
                  <span className="mt-0.5 block text-[0.78rem] font-semibold text-midnight/58">{link.text}</span>
                </span>
                <Icon name="ArrowRight" size={16} strokeWidth={2.6} className="shrink-0 text-midnight/35 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-midnight" />
              </Link>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
