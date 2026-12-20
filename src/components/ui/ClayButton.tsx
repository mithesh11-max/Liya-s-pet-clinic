import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Icon, type IconName } from './Icon';
import { cn } from '../../lib/utils';
import { bouncySpring } from '../../lib/motion';

export type ButtonVariant = 'primary' | 'dawn' | 'light' | 'outline' | 'outline-light' | 'soft';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ClayButtonProps {
  children: ReactNode;
  /** Internal route (React Router link). */
  to?: string;
  /** External / tel / mailto / WhatsApp URL. */
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  iconRight?: IconName;
  arrow?: boolean;
  className?: string;
  ariaLabel?: string;
  newTab?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
}

const MotionLink = motion.create(Link);

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-midnight text-pear shadow-[0_6px_0_#051540,0_18px_34px_-16px_rgba(8,31,92,0.6)] hover:bg-midnight-600 hover:shadow-[0_9px_0_#051540,0_24px_38px_-16px_rgba(8,31,92,0.5)] active:shadow-[0_3px_0_#051540]',
  dawn:
    'bg-dawn text-midnight shadow-[0_6px_0_#8FB8F2,0_18px_34px_-16px_rgba(8,31,92,0.45)] hover:bg-dawn-100 hover:shadow-[0_9px_0_#8FB8F2,0_24px_38px_-16px_rgba(8,31,92,0.4)] active:shadow-[0_3px_0_#8FB8F2]',
  light:
    'bg-pear text-midnight shadow-[0_6px_0_#C9C19A,0_18px_34px_-16px_rgba(8,31,92,0.45)] hover:bg-pear-50 hover:shadow-[0_9px_0_#C9C19A,0_24px_38px_-16px_rgba(8,31,92,0.4)] active:shadow-[0_3px_0_#C9C19A]',
  outline:
    'border-2 border-midnight/15 bg-white/60 text-midnight shadow-clay-sm backdrop-blur hover:border-midnight/35 hover:bg-white/85',
  'outline-light':
    'border-2 border-pear/25 bg-white/5 text-pear backdrop-blur hover:border-pear/55 hover:bg-white/10',
  soft: 'bg-dawn-100 text-midnight shadow-clay-sm hover:bg-dawn-200',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[0.82rem] gap-1.5 rounded-2xl',
  md: 'px-5 py-3 text-[0.92rem] gap-2 rounded-2xl sm:px-6',
  lg: 'px-6 py-3.5 text-[0.98rem] gap-2.5 rounded-[1.4rem] sm:px-7 sm:py-4 sm:text-base',
};

const iconSizes: Record<ButtonSize, number> = { sm: 15, md: 17, lg: 19 };

/**
 * Squishy clay button. Springs on hover, presses down on tap, nudges its arrow.
 * Renders a router Link, an external anchor or a native button automatically.
 */
export function ClayButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  arrow = false,
  className,
  ariaLabel,
  newTab = false,
  fullWidth = false,
  disabled = false,
}: ClayButtonProps) {
  const classes = cn(
    'group relative inline-flex select-none items-center justify-center whitespace-nowrap font-body font-extrabold tracking-[0.01em] outline-none transition-colors duration-200 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-logo',
    sizes[size],
    variants[variant],
    fullWidth && 'w-full',
    disabled && 'pointer-events-none opacity-50',
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-[3px] h-[38%] rounded-full bg-white/25 opacity-80 blur-[1px]"
      />
      {icon ? (
        <span className="relative z-10 flex shrink-0 items-center" aria-hidden="true">
          <Icon name={icon} size={iconSizes[size]} strokeWidth={2.4} />
        </span>
      ) : null}
      <span className="relative z-10">{children}</span>
      {arrow || iconRight ? (
        <span className="relative z-10 flex shrink-0 items-center" aria-hidden="true">
          {iconRight && !arrow ? (
            <Icon name={iconRight} size={iconSizes[size]} strokeWidth={2.4} />
          ) : (
            <Icon
              name={iconRight ?? 'ArrowRight'}
              size={iconSizes[size]}
              strokeWidth={2.6}
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-active:translate-x-0.5"
            />
          )}
        </span>
      ) : null}
    </>
  );

  const motionProps = {
    whileHover: disabled ? undefined : { scale: 1.035, y: -2 },
    whileTap: disabled ? undefined : { scale: 0.95, y: 2, rotate: -0.6 },
    transition: bouncySpring,
    'data-clay-button': variant,
  };

  if (to) {
    return (
      <MotionLink
        to={to}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        data-reveal
        {...motionProps}
      >
        {inner}
      </MotionLink>
    );
  }

  if (href) {
    const external = newTab || /^https?:\/\//.test(href);
    return (
      <motion.a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        data-reveal
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...motionProps}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      disabled={disabled}
      data-reveal
      {...motionProps}
    >
      {inner}
    </motion.button>
  );
}
