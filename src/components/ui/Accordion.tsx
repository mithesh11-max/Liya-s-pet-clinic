import { useId, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Icon } from './Icon';
import { cn } from '../../lib/utils';
import { easeSoft } from '../../lib/motion';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  /** Optional leading number/label shown before the title. */
  number?: ReactNode;
  /** Optional trailing meta shown before the chevron (e.g. "10 links"). */
  meta?: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** IDs that should start open. */
  defaultOpen?: string[];
  allowMultiple?: boolean;
  className?: string;
  itemClassName?: string;
  buttonClassName?: string;
  panelClassName?: string;
  tone?: 'light' | 'dark';
  ariaLabel?: string;
}

/**
 * Accessible, spring-animated accordion.
 * Panels stay in the DOM (collapsed to height 0) so every answer is present
 * in the prerendered HTML for search engines and readers.
 */
export function Accordion({
  items,
  defaultOpen = [],
  allowMultiple = false,
  className,
  itemClassName,
  buttonClassName,
  panelClassName,
  tone = 'light',
  ariaLabel,
}: AccordionProps) {
  const baseId = useId().replace(/:/g, '');
  const [openIds, setOpenIds] = useState<string[]>(defaultOpen);
  const isDark = tone === 'dark';

  const toggle = (id: string) => {
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  };

  return (
    <div className={cn('space-y-3.5', className)} role="list" aria-label={ariaLabel}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            role="listitem"
            className={cn(
              'rounded-[1.6rem] border transition-[background-color,border-color,box-shadow] duration-300',
              isDark
                ? cn(
                    'border-pear/12 bg-white/[0.055] backdrop-blur-sm',
                    isOpen && 'border-dawn-200/30 bg-white/[0.09] shadow-clay-dark',
                  )
                : cn(
                    'border-midnight/10 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_34px_-24px_rgba(8,31,92,0.35)] backdrop-blur-sm',
                    isOpen && 'border-midnight/15 bg-white/80 shadow-clay',
                  ),
              itemClassName,
            )}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={cn(
                  'group/acc flex w-full items-center gap-3 rounded-[1.6rem] px-4 py-4 text-left outline-none transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-logo sm:gap-4 sm:px-6 sm:py-5',
                  isDark ? 'text-pear' : 'text-midnight',
                  buttonClassName,
                )}
              >
                {item.number !== undefined ? (
                  <span
                    className={cn(
                      'shrink-0 font-display text-sm font-extrabold tabular-nums sm:text-base',
                      isDark ? 'text-dawn-200/85' : 'text-midnight/65',
                    )}
                  >
                    {item.number}
                  </span>
                ) : null}
                <span
                  className={cn(
                    'min-w-0 flex-1 font-display font-bold leading-snug tracking-[-0.005em]',
                    'text-[1.02rem] sm:text-[1.16rem]',
                  )}
                >
                  {item.title}
                </span>
                {item.meta ? (
                  <span
                    className={cn(
                      'hidden shrink-0 text-xs font-bold sm:inline-flex',
                      isDark ? 'text-pear/70' : 'text-midnight/60',
                    )}
                  >
                    {item.meta}
                  </span>
                ) : null}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 180 : 0, scale: isOpen ? 1.04 : 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:h-9 sm:w-9',
                    isOpen
                      ? 'bg-midnight text-pear shadow-[0_4px_0_#051540]'
                      : isDark
                        ? 'bg-white/10 text-pear group-hover/acc:bg-white/20'
                        : 'bg-dawn-100 text-midnight group-hover/acc:bg-dawn-200',
                  )}
                >
                  <Icon name="ChevronDown" size={17} strokeWidth={2.8} />
                </motion.span>
              </button>
            </h3>

            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              initial={false}
              animate={{
                height: isOpen ? 'auto' : 0,
                opacity: isOpen ? 1 : 0,
                visibility: isOpen ? 'visible' : 'hidden',
              }}
              transition={{
                height: { duration: 0.42, ease: easeSoft },
                opacity: { duration: 0.28, ease: 'easeOut' },
                visibility: { duration: 0, delay: isOpen ? 0 : 0.4 },
              }}
              className="overflow-hidden"
            >
              <div
                className={cn(
                  'px-4 pb-5 sm:px-6 sm:pb-6',
                  item.number !== undefined ? 'sm:pl-[3.25rem]' : '',
                  panelClassName,
                )}
              >
                {item.content}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
