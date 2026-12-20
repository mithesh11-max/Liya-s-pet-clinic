import { motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { APPOINTMENT_OPTIONS } from './bookingConstants';
import type { AppointmentServiceId } from './bookingTypes';
import { cn } from '../../lib/utils';

interface Step1ServiceSelectProps {
  selectedService: AppointmentServiceId | '';
  error?: string;
  onSelect: (serviceId: AppointmentServiceId) => void;
  onContinue: () => void;
}

export function Step1ServiceSelect({
  selectedService,
  error,
  onSelect,
  onContinue,
}: Step1ServiceSelectProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/55">
          Step 1 · Appointment Type
        </p>
        <h3 className="mt-1.5 font-display text-[1.45rem] font-bold leading-snug text-midnight sm:text-[1.7rem]">
          What brings you and your little companion to us today?
        </h3>
        <p className="mt-1 text-[0.88rem] font-semibold text-midnight/65">
          Select the visit type below — the remaining questions adapt to your pet and service automatically.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="radiogroup" aria-label="Appointment type">
        {APPOINTMENT_OPTIONS.map((option) => {
          const isSelected = selectedService === option.id;
          const isEmergency = Boolean(option.isEmergency);

          return (
            <motion.button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelect(option.id)}
              className={cn(
                'group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border-2 p-4 text-left transition-all duration-200',
                isEmergency
                  ? isSelected
                    ? 'border-midnight bg-midnight text-pear shadow-[0_6px_0_#051540] sm:col-span-2 lg:col-span-3'
                    : 'border-midnight/30 bg-dawn-100/80 text-midnight hover:border-midnight hover:bg-dawn-100 sm:col-span-2 lg:col-span-3'
                  : isSelected
                    ? 'border-midnight bg-midnight text-pear shadow-[0_6px_0_#051540]'
                    : 'border-midnight/12 bg-white/85 text-midnight hover:border-midnight/35 hover:bg-white',
              )}
            >
              <div className="flex items-start justify-between gap-2.5">
                {option.thumbnail ? (
                  <div
                    className={cn(
                      'relative flex h-12 w-12 shrink-0 items-end justify-center overflow-hidden rounded-2xl border transition-transform duration-300 group-hover:scale-105',
                      isSelected ? 'border-white/20 bg-dawn' : 'border-midnight/10 bg-dawn-50',
                    )}
                  >
                    <img
                      src={option.thumbnail}
                      alt={option.thumbnailAlt ?? ''}
                      aria-hidden="true"
                      className="h-[92%] w-auto object-contain object-bottom"
                    />
                  </div>
                ) : (
                  <span
                    className={cn(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors',
                      isEmergency
                        ? isSelected
                          ? 'bg-dawn-200 text-midnight'
                          : 'bg-midnight text-pear'
                        : isSelected
                          ? 'bg-dawn-200 text-midnight'
                          : 'bg-dawn-100 text-midnight',
                    )}
                    aria-hidden="true"
                  >
                    <Icon name={option.icon} size={22} strokeWidth={2.4} />
                  </span>
                )}

                <span
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                    isSelected
                      ? 'border-dawn-200 bg-dawn-200 text-midnight'
                      : isEmergency
                        ? 'border-midnight/25 bg-white/70 text-midnight'
                        : 'border-midnight/15 bg-transparent',
                  )}
                >
                  {isSelected ? <Icon name="Check" size={13} strokeWidth={3} /> : null}
                </span>
              </div>

              <div className="mt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-[1rem] font-bold leading-snug">{option.title}</span>
                  {isEmergency ? (
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-[0.64rem] font-extrabold uppercase tracking-[0.14em]',
                        isSelected ? 'bg-dawn-200 text-midnight' : 'bg-midnight text-pear',
                      )}
                    >
                      Priority Triage
                    </span>
                  ) : null}
                </div>
                <p
                  className={cn(
                    'mt-1 text-[0.78rem] font-semibold leading-snug',
                    isSelected ? 'text-pear/78' : 'text-midnight/62',
                  )}
                >
                  {option.subtitle}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {error ? (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-2xl bg-midnight px-4 py-2.5 text-[0.82rem] font-bold text-dawn-200"
        >
          <Icon name="AlertCircle" size={16} strokeWidth={2.5} />
          {error}
        </p>
      ) : null}

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-midnight px-6 py-3.5 font-body text-[0.94rem] font-extrabold text-pear shadow-[0_5px_0_#051540] transition-all hover:-translate-y-0.5 hover:bg-midnight-600 active:translate-y-0.5 sm:w-auto"
        >
          <span>Continue</span>
          <Icon name="ArrowRight" size={17} strokeWidth={2.6} />
        </button>
      </div>
    </div>
  );
}
