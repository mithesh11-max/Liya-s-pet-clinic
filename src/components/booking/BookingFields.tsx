import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { cn } from '../../lib/utils';

interface FieldWrapperProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FieldWrapper({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="block font-display text-[0.94rem] font-bold leading-snug text-midnight"
        >
          {label}
          {required ? (
            <span className="ml-1 text-[0.78rem] font-extrabold text-midnight/55" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="ml-1.5 text-[0.7rem] font-bold text-midnight/45">(Optional)</span>
          )}
        </label>
        {hint ? <span className="text-[0.72rem] font-semibold text-midnight/55">{hint}</span> : null}
      </div>

      {children}

      <AnimatePresence mode="wait">
        {error ? (
          <motion.p
            key={error}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="flex items-start gap-1.5 rounded-xl bg-midnight px-3 py-1.5 text-[0.76rem] font-bold text-dawn-200"
          >
            <Icon name="AlertCircle" size={14} strokeWidth={2.5} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export const inputBaseClass =
  'w-full rounded-2xl border-2 border-midnight/12 bg-white/85 px-3.5 py-3 text-[16px] font-semibold text-midnight placeholder:text-midnight/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] outline-none transition-all duration-200 focus:border-midnight focus:bg-white focus:ring-4 focus:ring-dawn-200/60 sm:px-4 sm:text-[0.92rem]';

interface ChoicePillsProps<T extends string> {
  options: readonly T[];
  value: T | '';
  onChange: (value: T) => void;
  columns?: 'auto' | '2' | '3';
  ariaLabel: string;
}

export function ChoicePills<T extends string>({
  options,
  value,
  onChange,
  columns = 'auto',
  ariaLabel,
}: ChoicePillsProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        'gap-2',
        columns === 'auto' && 'flex flex-wrap',
        columns === '2' && 'grid grid-cols-2',
        columns === '3' && 'grid grid-cols-2 sm:grid-cols-3',
      )}
    >
      {options.map((opt) => {
        const selected = value === opt;
        return (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt)}
            className={cn(
              'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border-2 px-3.5 py-2.5 text-center text-[0.84rem] font-extrabold transition-all duration-200',
              selected
                ? 'border-midnight bg-midnight text-pear shadow-[0_4px_0_#051540]'
                : 'border-midnight/12 bg-white/80 text-midnight hover:border-midnight/35 hover:bg-white',
            )}
          >
            {selected ? <Icon name="Check" size={14} strokeWidth={3} className="shrink-0 text-dawn-200" /> : null}
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

interface MultiChoicePillsProps {
  options: readonly string[];
  values: string[];
  onToggle: (option: string) => void;
  ariaLabel: string;
  exclusiveNone?: boolean;
}

export function MultiChoicePills({
  options,
  values,
  onToggle,
  ariaLabel,
}: MultiChoicePillsProps) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const selected = values.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={selected}
            onClick={() => onToggle(opt)}
            className={cn(
              'inline-flex min-h-[44px] items-center gap-2 rounded-2xl border-2 px-3.5 py-2 text-[0.84rem] font-extrabold transition-all duration-200',
              selected
                ? 'border-midnight bg-midnight text-pear shadow-[0_4px_0_#051540]'
                : 'border-midnight/12 bg-white/80 text-midnight hover:border-midnight/35 hover:bg-white',
            )}
          >
            {selected ? <Icon name="Check" size={14} strokeWidth={3} className="shrink-0 text-dawn-200" /> : null}
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}
