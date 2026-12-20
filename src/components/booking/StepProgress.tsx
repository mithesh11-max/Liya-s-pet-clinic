import { motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { cn } from '../../lib/utils';
import { softSpring } from '../../lib/motion';

interface StepProgressProps {
  currentStep: number;
  isEmergency: boolean;
  onSelectStep: (step: number) => void;
  highestVisited: number;
}

const STANDARD_STEPS = [
  { num: 1, label: 'Visit type' },
  { num: 2, label: 'Owner & pet' },
  { num: 3, label: 'Details & slot' },
  { num: 4, label: 'Review & send' },
];

export function StepProgress({
  currentStep,
  isEmergency,
  onSelectStep,
  highestVisited,
}: StepProgressProps) {
  if (isEmergency) {
    return (
      <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-midnight/15 bg-dawn-100/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-midnight text-pear">
            <Icon name="AlertTriangle" size={14} strokeWidth={2.5} />
          </span>
          <div>
            <p className="font-display text-[0.9rem] font-bold leading-none text-midnight">
              Priority Emergency Flow
            </p>
            <p className="mt-0.5 text-[0.72rem] font-bold text-midnight/65">
              Fast 20-second urgent intake · Call first for life-threatening signs
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSelectStep(1)}
          className="shrink-0 rounded-full border border-midnight/20 bg-white/80 px-3 py-1 text-[0.72rem] font-extrabold text-midnight transition-colors hover:bg-midnight hover:text-pear"
        >
          Change type
        </button>
      </div>
    );
  }

  const pct = ((currentStep - 1) / (STANDARD_STEPS.length - 1)) * 100;

  return (
    <div className="mb-6">
      <div className="mb-2.5 flex items-center justify-between text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-midnight/60">
        <span>Step {currentStep} of {STANDARD_STEPS.length}</span>
        <span>{STANDARD_STEPS[currentStep - 1]?.label}</span>
      </div>

      {/* Smooth bar */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-midnight/10">
        <motion.div
          className="h-full rounded-full bg-midnight"
          initial={false}
          animate={{ width: `${Math.max(12, pct)}%` }}
          transition={softSpring}
        />
      </div>

      {/* Clickable step indicators */}
      <ol className="mt-3 grid grid-cols-4 gap-1.5" role="list">
        {STANDARD_STEPS.map((item) => {
          const isCurrent = currentStep === item.num;
          const isDone = item.num < currentStep;
          const canJump = item.num <= highestVisited && item.num !== currentStep;

          return (
            <li key={item.num}>
              <button
                type="button"
                disabled={!canJump}
                onClick={() => canJump && onSelectStep(item.num)}
                className={cn(
                  'flex w-full items-center gap-1.5 rounded-xl px-2 py-1.5 text-left text-[0.72rem] font-bold transition-all',
                  isCurrent
                    ? 'bg-midnight text-pear shadow-sm'
                    : isDone
                      ? 'bg-dawn-100 text-midnight hover:bg-dawn-200'
                      : 'bg-white/40 text-midnight/40',
                  !canJump && !isCurrent && 'cursor-default',
                )}
              >
                <span
                  className={cn(
                    'flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[0.62rem] font-extrabold',
                    isCurrent
                      ? 'bg-dawn-200 text-midnight'
                      : isDone
                        ? 'bg-midnight text-pear'
                        : 'bg-midnight/10 text-midnight/45',
                  )}
                >
                  {isDone ? <Icon name="Check" size={10} strokeWidth={3} /> : item.num}
                </span>
                <span className="truncate hidden sm:inline">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
