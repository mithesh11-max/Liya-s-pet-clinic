import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { BookingSidebar } from './BookingSidebar';
import { EmergencyFlow } from './EmergencyFlow';
import { Step1ServiceSelect } from './Step1ServiceSelect';
import { Step2OwnerPet } from './Step2OwnerPet';
import { Step3ServiceDetails } from './Step3ServiceDetails';
import { Step4ReviewSubmit } from './Step4ReviewSubmit';
import { StepProgress } from './StepProgress';
import { createInitialBookingState } from './bookingConstants';
import type { AppointmentServiceId, BookingState, ValidationErrors } from './bookingTypes';
import { validateEmergency, validateStep } from './bookingUtils';
import { cn } from '../../lib/utils';

interface AppointmentBookingProps {
  id?: string;
  defaultService?: AppointmentServiceId | '';
  className?: string;
}

export function AppointmentBooking({
  id = 'appointment',
  defaultService = '',
  className,
}: AppointmentBookingProps) {
  const [state, setState] = useState<BookingState>(() => createInitialBookingState(defaultService));
  const [step, setStep] = useState<number>(defaultService ? 2 : 1);
  const [highestVisited, setHighestVisited] = useState<number>(defaultService ? 2 : 1);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const panelRef = useRef<HTMLDivElement | null>(null);

  const isEmergency = state.service === 'emergency';

  const scrollFormIntoView = useCallback(() => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    if (rect.top < 76 || rect.top > window.innerHeight * 0.65) {
      const top = Math.max(0, window.scrollY + rect.top - 84);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const goToStep = useCallback(
    (nextStep: number) => {
      setErrors({});
      setStep(nextStep);
      setHighestVisited((prev) => Math.max(prev, nextStep));
      window.requestAnimationFrame(scrollFormIntoView);
    },
    [scrollFormIntoView],
  );

  const handleSelectService = (serviceId: AppointmentServiceId) => {
    setErrors({});
    setState((prev) => ({
      ...prev,
      service: serviceId,
      accuracyConfirmed: false,
    }));
    // Advance immediately into Emergency priority flow or Step 2 Owner & Pet
    setStep(2);
    setHighestVisited((prev) => Math.max(prev, 2));
    window.requestAnimationFrame(scrollFormIntoView);
  };

  const handleStep1Continue = () => {
    const stepErrors = validateStep(1, state);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    goToStep(2);
  };

  const handleStep2Next = () => {
    const stepErrors = validateStep(2, state);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      scrollFormIntoView();
      return;
    }
    goToStep(3);
  };

  const handleStep3Next = () => {
    const stepErrors = validateStep(3, state);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      scrollFormIntoView();
      return;
    }
    goToStep(4);
  };

  const handleStep4Validate = (): boolean => {
    const stepErrors = validateStep(4, state);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleEmergencyValidate = (): boolean => {
    const emErrors = validateEmergency(state);
    if (Object.keys(emErrors).length > 0) {
      setErrors(emErrors);
      scrollFormIntoView();
      return false;
    }
    setErrors({});
    return true;
  };

  const handleReset = () => {
    setState(createInitialBookingState(''));
    setStep(1);
    setHighestVisited(1);
    setErrors({});
    window.requestAnimationFrame(scrollFormIntoView);
  };

  const clearErrorPrefix = (prefix: string) => {
    setErrors((prev) => {
      const next: ValidationErrors = {};
      let changed = false;
      for (const [k, v] of Object.entries(prev)) {
        if (k.startsWith(prefix)) {
          changed = true;
        } else {
          next[k] = v;
        }
      }
      return changed ? next : prev;
    });
  };

  return (
    <section id={id} className={cn('section-pad relative scroll-mt-24 overflow-hidden', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-pear via-dawn-50/70 to-pear"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 -z-10 h-96 w-96 rounded-full bg-dawn-100/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 -z-10 h-96 w-96 rounded-full bg-dawn-200/45 blur-3xl"
      />

      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Smart Appointment Booking"
          title="Book a visit tailored to your pet."
          description="Answer a few quick, pet-specific questions and send your structured request directly to our clinic on WhatsApp."
          className="max-w-3xl"
        />

        {/* Large rounded two-column container */}
        <div
          ref={panelRef}
          className="mt-8 overflow-hidden rounded-[2rem] border border-midnight/12 bg-pear p-2.5 shadow-clay-lg sm:mt-10 sm:rounded-[2.75rem] sm:p-5 lg:mt-12 lg:p-6"
        >
          <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-7">
            {/* Left Column on desktop (below form on mobile so booking steps appear first) */}
            <div className="order-2 lg:sticky lg:top-24 lg:order-1">
              <BookingSidebar state={state} />
            </div>

            {/* Right Column: Conditional Multi-Step Form */}
            <div className="order-1 rounded-[1.6rem] border border-midnight/10 bg-dawn-50/55 p-3.5 sm:rounded-[1.9rem] sm:p-6 lg:order-2 lg:p-7">
              <StepProgress
                currentStep={step}
                isEmergency={isEmergency && step > 1}
                onSelectStep={goToStep}
                highestVisited={highestVisited}
              />

              <AnimatePresence mode="wait">
                {isEmergency && step > 1 ? (
                  <motion.div
                    key="emergency-flow"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
                    <EmergencyFlow
                      state={state}
                      errors={errors}
                      onUpdateEmergency={(patch) => {
                        clearErrorPrefix('emergency.');
                        setState((prev) => ({
                          ...prev,
                          emergency: { ...prev.emergency, ...patch },
                        }));
                      }}
                      onValidateAndSend={handleEmergencyValidate}
                      onBackToServices={() => goToStep(1)}
                    />
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
                    <Step1ServiceSelect
                      selectedService={state.service}
                      error={errors.service}
                      onSelect={handleSelectService}
                      onContinue={handleStep1Continue}
                    />
                  </motion.div>
                ) : step === 2 ? (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
                    <Step2OwnerPet
                      state={state}
                      errors={errors}
                      onUpdateOwner={(patch) => {
                        clearErrorPrefix('owner.');
                        setState((prev) => ({
                          ...prev,
                          owner: { ...prev.owner, ...patch },
                        }));
                      }}
                      onUpdatePet={(patch) => {
                        clearErrorPrefix('pet.');
                        setState((prev) => ({
                          ...prev,
                          pet: { ...prev.pet, ...patch },
                        }));
                      }}
                      onBack={() => goToStep(1)}
                      onNext={handleStep2Next}
                    />
                  </motion.div>
                ) : step === 3 ? (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
                    <Step3ServiceDetails
                      state={state}
                      errors={errors}
                      onUpdateState={(key, value) => {
                        clearErrorPrefix(String(key));
                        setState((prev) => ({
                          ...prev,
                          [key]: value,
                        }));
                      }}
                      onBack={() => goToStep(2)}
                      onNext={handleStep3Next}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                  >
                    <Step4ReviewSubmit
                      state={state}
                      errors={errors}
                      onToggleAccuracy={(checked) => {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.accuracyConfirmed;
                          return next;
                        });
                        setState((prev) => ({ ...prev, accuracyConfirmed: checked }));
                      }}
                      onJumpToStep={goToStep}
                      onBack={() => goToStep(3)}
                      onSubmitValidate={handleStep4Validate}
                      onReset={handleReset}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
