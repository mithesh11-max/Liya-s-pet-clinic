import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import {
  AVIAN_DURATION_OPTIONS,
  CLINIC_SESSIONS,
  DEWORMING_SYMPTOM_OPTIONS,
  GENERAL_DURATION_OPTIONS,
  GROOMING_TYPE_OPTIONS,
} from './bookingConstants';
import { ChoicePills, FieldWrapper, inputBaseClass, MultiChoicePills } from './BookingFields';
import { getResolvedSpeciesOrBreed, getServiceLabel, getTodayLocalISO } from './bookingUtils';
import type { BookingState, SessionId, ValidationErrors } from './bookingTypes';
import { cn } from '../../lib/utils';

interface Step3ServiceDetailsProps {
  state: BookingState;
  errors: ValidationErrors;
  onUpdateState: <K extends keyof BookingState>(key: K, value: BookingState[K]) => void;
  onBack: () => void;
  onNext: () => void;
}

export function Step3ServiceDetails({
  state,
  errors,
  onUpdateState,
  onBack,
  onNext,
}: Step3ServiceDetailsProps) {
  const svc = state.service;
  const step2Species = getResolvedSpeciesOrBreed(state);
  const todayISO = getTodayLocalISO();

  const toggleGroomingType = (option: string) => {
    const exists = state.grooming.groomingTypes.includes(option);
    const next = exists
      ? state.grooming.groomingTypes.filter((item) => item !== option)
      : [...state.grooming.groomingTypes, option];
    onUpdateState('grooming', { ...state.grooming, groomingTypes: next });
  };

  const toggleDewormingSymptom = (option: string) => {
    const current = state.deworming.symptoms;
    if (option === 'None') {
      const next = current.includes('None') ? [] : ['None'];
      onUpdateState('deworming', { ...state.deworming, symptoms: next, otherSymptomNote: '' });
      return;
    }
    const withoutNone = current.filter((item) => item !== 'None');
    const exists = withoutNone.includes(option);
    const next = exists
      ? withoutNone.filter((item) => item !== option)
      : [...withoutNone, option];
    onUpdateState('deworming', { ...state.deworming, symptoms: next });
  };

  const handleSessionChange = (session: SessionId) => {
    const defaultSlot = CLINIC_SESSIONS[session].slots[0];
    onUpdateState('schedule', {
      ...state.schedule,
      session,
      preferredTime: defaultSlot,
    });
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/55">
          Step 3 · {getServiceLabel(svc)} Details &amp; Timing
        </p>
        <h3 className="mt-1.5 font-display text-[1.45rem] font-bold leading-snug text-midnight sm:text-[1.65rem]">
          A few specific questions for {state.pet.name.trim() || 'your companion'}
        </h3>
      </div>

      {/* Conditional Service Questionnaire (A–H) */}
      <div className="space-y-5 rounded-[1.5rem] border border-midnight/10 bg-white/55 p-3.5 sm:rounded-[1.75rem] sm:p-5">
        {/* A. General Consultation */}
        {svc === 'general-consultation' ? (
          <>
            <FieldWrapper
              label="What would you like the veterinarian to examine?"
              htmlFor="gen-examine"
              required
              error={errors['general.examineArea']}
            >
              <input
                id="gen-examine"
                type="text"
                value={state.general.examineArea}
                onChange={(e) =>
                  onUpdateState('general', { ...state.general, examineArea: e.target.value })
                }
                placeholder="e.g. Skin / coat, ears, appetite, limping, general checkup"
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="Brief description of the concern"
              htmlFor="gen-desc"
              required
              error={errors['general.concernDescription']}
            >
              <textarea
                id="gen-desc"
                rows={3}
                value={state.general.concernDescription}
                onChange={(e) =>
                  onUpdateState('general', { ...state.general, concernDescription: e.target.value })
                }
                placeholder="Share what you have noticed — appetite, energy, itching, digestion or general wellness..."
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="How long has your pet been experiencing this?"
              required
              error={errors['general.duration']}
            >
              <ChoicePills
                ariaLabel="Symptom duration"
                options={GENERAL_DURATION_OPTIONS}
                value={state.general.duration}
                onChange={(duration) =>
                  onUpdateState('general', { ...state.general, duration })
                }
              />
            </FieldWrapper>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Is your pet currently taking any medication?"
                required
                error={errors['general.takingMedication']}
              >
                <ChoicePills
                  ariaLabel="Currently taking medication"
                  options={['Yes', 'No'] as const}
                  value={state.general.takingMedication}
                  onChange={(takingMedication) =>
                    onUpdateState('general', { ...state.general, takingMedication })
                  }
                  columns="2"
                />
              </FieldWrapper>

              <FieldWrapper
                label="Has your pet visited another veterinarian for this concern?"
                required
                error={errors['general.visitedAnotherVet']}
              >
                <ChoicePills
                  ariaLabel="Visited another vet"
                  options={['Yes', 'No'] as const}
                  value={state.general.visitedAnotherVet}
                  onChange={(visitedAnotherVet) =>
                    onUpdateState('general', { ...state.general, visitedAnotherVet })
                  }
                  columns="2"
                />
              </FieldWrapper>
            </div>
          </>
        ) : null}

        {/* B. Avian & Exotic Pet Consultation */}
        {svc === 'avian-exotic' ? (
          <>
            {!step2Species ? (
              <FieldWrapper
                label="Species of bird or exotic animal"
                htmlFor="avian-species"
                required
                error={errors['avianExotic.speciesOverride']}
              >
                <input
                  id="avian-species"
                  type="text"
                  value={state.avianExotic.speciesOverride}
                  onChange={(e) =>
                    onUpdateState('avianExotic', {
                      ...state.avianExotic,
                      speciesOverride: e.target.value,
                    })
                  }
                  placeholder="e.g. Cockatiel, Indian Star Tortoise, Iguana, Guinea Pig"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-midnight/10 bg-dawn-50 px-4 py-2.5 text-[0.82rem]">
                <span className="font-bold text-midnight/65">
                  Species from Step 2: <strong className="text-midnight">{step2Species}</strong>
                </span>
                <span className="text-[0.72rem] font-bold text-midnight/50">Carried forward automatically</span>
              </div>
            )}

            <FieldWrapper
              label="What is the main concern?"
              htmlFor="avian-concern"
              required
              error={errors['avianExotic.mainConcern']}
            >
              <textarea
                id="avian-concern"
                rows={3}
                value={state.avianExotic.mainConcern}
                onChange={(e) =>
                  onUpdateState('avianExotic', { ...state.avianExotic, mainConcern: e.target.value })
                }
                placeholder="e.g. Fluffed feathers, quiet behaviour, shell issue, beak overgrowth, egg-binding concern, routine checkup"
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="Is the animal eating and drinking normally?"
              required
              error={errors['avianExotic.eatingDrinkingNormally']}
            >
              <ChoicePills
                ariaLabel="Eating and drinking normally"
                options={['Yes', 'No', 'Less than usual', 'Not sure'] as const}
                value={state.avianExotic.eatingDrinkingNormally}
                onChange={(eatingDrinkingNormally) =>
                  onUpdateState('avianExotic', { ...state.avianExotic, eatingDrinkingNormally })
                }
              />
            </FieldWrapper>

            <FieldWrapper
              label="Any unusual behaviour or symptoms?"
              htmlFor="avian-behaviour"
              hint="Droppings, breathing, feathers, shell, movement"
            >
              <input
                id="avian-behaviour"
                type="text"
                value={state.avianExotic.unusualBehaviour}
                onChange={(e) =>
                  onUpdateState('avianExotic', {
                    ...state.avianExotic,
                    unusualBehaviour: e.target.value,
                  })
                }
                placeholder="e.g. Sitting at cage bottom, watery droppings, overgrown beak"
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="How long has this been happening?"
              required
              error={errors['avianExotic.duration']}
            >
              <ChoicePills
                ariaLabel="Avian or exotic symptom duration"
                options={AVIAN_DURATION_OPTIONS}
                value={state.avianExotic.duration}
                onChange={(duration) =>
                  onUpdateState('avianExotic', { ...state.avianExotic, duration })
                }
              />
            </FieldWrapper>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Previous treatment, if any"
                htmlFor="avian-prev-treatment"
              >
                <input
                  id="avian-prev-treatment"
                  type="text"
                  value={state.avianExotic.previousTreatment}
                  onChange={(e) =>
                    onUpdateState('avianExotic', {
                      ...state.avianExotic,
                      previousTreatment: e.target.value,
                    })
                  }
                  placeholder="Any supplements, drops or prior visit"
                  className={inputBaseClass}
                />
              </FieldWrapper>

              <FieldWrapper
                label="Additional information"
                htmlFor="avian-extra"
              >
                <input
                  id="avian-extra"
                  type="text"
                  value={state.avianExotic.additionalInfo}
                  onChange={(e) =>
                    onUpdateState('avianExotic', {
                      ...state.avianExotic,
                      additionalInfo: e.target.value,
                    })
                  }
                  placeholder="Diet, housing, enclosure temperature, etc."
                  className={inputBaseClass}
                />
              </FieldWrapper>
            </div>
          </>
        ) : null}

        {/* C. Vaccination */}
        {svc === 'vaccination' ? (
          <>
            <FieldWrapper
              label="Is this the first vaccination or a booster?"
              required
              error={errors['vaccination.doseType']}
            >
              <ChoicePills
                ariaLabel="Vaccination dose type"
                options={['First vaccination', 'Booster', 'Not sure'] as const}
                value={state.vaccination.doseType}
                onChange={(doseType) =>
                  onUpdateState('vaccination', { ...state.vaccination, doseType })
                }
                columns="3"
              />
            </FieldWrapper>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Previous vaccination date, if known"
                htmlFor="vac-prev-date"
              >
                <input
                  id="vac-prev-date"
                  type="text"
                  value={state.vaccination.previousDate}
                  onChange={(e) =>
                    onUpdateState('vaccination', { ...state.vaccination, previousDate: e.target.value })
                  }
                  placeholder="e.g. Oct 2025 or Not applicable"
                  className={inputBaseClass}
                />
              </FieldWrapper>

              <FieldWrapper
                label="Vaccination records available?"
                required
                error={errors['vaccination.recordsAvailable']}
              >
                <ChoicePills
                  ariaLabel="Vaccination records available"
                  options={['Yes', 'No'] as const}
                  value={state.vaccination.recordsAvailable}
                  onChange={(recordsAvailable) =>
                    onUpdateState('vaccination', { ...state.vaccination, recordsAvailable })
                  }
                  columns="2"
                />
              </FieldWrapper>
            </div>

            <FieldWrapper
              label="Is the pet currently healthy?"
              required
              error={errors['vaccination.currentlyHealthy']}
            >
              <ChoicePills
                ariaLabel="Currently healthy"
                options={['Yes', 'No', 'Not sure'] as const}
                value={state.vaccination.currentlyHealthy}
                onChange={(currentlyHealthy) =>
                  onUpdateState('vaccination', { ...state.vaccination, currentlyHealthy })
                }
                columns="3"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Any previous vaccine reactions?"
              required
              error={errors['vaccination.previousReactions']}
            >
              <ChoicePills
                ariaLabel="Previous vaccine reactions"
                options={['Yes', 'No'] as const}
                value={state.vaccination.previousReactions}
                onChange={(previousReactions) =>
                  onUpdateState('vaccination', {
                    ...state.vaccination,
                    previousReactions,
                    reactionDetails:
                      previousReactions === 'No' ? '' : state.vaccination.reactionDetails,
                  })
                }
                columns="2"
              />
            </FieldWrapper>

            <AnimatePresence>
              {state.vaccination.previousReactions === 'Yes' ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <FieldWrapper
                    label="Please share a short explanation of the previous reaction"
                    htmlFor="vac-reaction-details"
                    required
                    error={errors['vaccination.reactionDetails']}
                  >
                    <input
                      id="vac-reaction-details"
                      type="text"
                      value={state.vaccination.reactionDetails}
                      onChange={(e) =>
                        onUpdateState('vaccination', {
                          ...state.vaccination,
                          reactionDetails: e.target.value,
                        })
                      }
                      placeholder="e.g. Mild lethargy, swelling at injection site"
                      className={inputBaseClass}
                    />
                  </FieldWrapper>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </>
        ) : null}

        {/* D. Grooming */}
        {svc === 'grooming' ? (
          <>
            <FieldWrapper
              label="Type of grooming required"
              required
              hint="Select one or more"
              error={errors['grooming.groomingTypes']}
            >
              <MultiChoicePills
                ariaLabel="Grooming services required"
                options={GROOMING_TYPE_OPTIONS}
                values={state.grooming.groomingTypes}
                onToggle={toggleGroomingType}
              />
            </FieldWrapper>

            {state.grooming.groomingTypes.includes('Other') ? (
              <FieldWrapper
                label="Specify other grooming requirement"
                htmlFor="grooming-other"
                required
                error={errors['grooming.otherGrooming']}
              >
                <input
                  id="grooming-other"
                  type="text"
                  value={state.grooming.otherGrooming}
                  onChange={(e) =>
                    onUpdateState('grooming', { ...state.grooming, otherGrooming: e.target.value })
                  }
                  placeholder="e.g. De-matting, sanitary trim"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            ) : null}

            {!step2Species ? (
              <FieldWrapper
                label="Pet breed"
                htmlFor="grooming-breed-fallback"
              >
                <input
                  id="grooming-breed-fallback"
                  type="text"
                  value={state.grooming.breedFallback}
                  onChange={(e) =>
                    onUpdateState('grooming', { ...state.grooming, breedFallback: e.target.value })
                  }
                  placeholder="Enter breed or coat type"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            ) : null}

            <FieldWrapper
              label="Approximate size"
              required
              error={errors['grooming.size']}
            >
              <ChoicePills
                ariaLabel="Approximate pet size"
                options={['Small', 'Medium', 'Large'] as const}
                value={state.grooming.size}
                onChange={(size) => onUpdateState('grooming', { ...state.grooming, size })}
                columns="3"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Any skin problems, wounds or sensitivities?"
              required
              error={errors['grooming.skinProblems']}
            >
              <ChoicePills
                ariaLabel="Skin problems or sensitivities"
                options={['Yes', 'No'] as const}
                value={state.grooming.skinProblems}
                onChange={(skinProblems) =>
                  onUpdateState('grooming', {
                    ...state.grooming,
                    skinProblems,
                    skinDetails: skinProblems === 'No' ? '' : state.grooming.skinDetails,
                  })
                }
                columns="2"
              />
            </FieldWrapper>

            {state.grooming.skinProblems === 'Yes' ? (
              <FieldWrapper
                label="Brief note on skin sensitivity"
                htmlFor="grooming-skin-note"
              >
                <input
                  id="grooming-skin-note"
                  type="text"
                  value={state.grooming.skinDetails}
                  onChange={(e) =>
                    onUpdateState('grooming', { ...state.grooming, skinDetails: e.target.value })
                  }
                  placeholder="e.g. Dry patches, hot spot on paw, medicated shampoo needed"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            ) : null}
          </>
        ) : null}

        {/* E. Diagnostics / X-ray */}
        {svc === 'diagnostics' ? (
          <>
            <FieldWrapper
              label="What symptoms or medical concern require investigation?"
              htmlFor="diag-concern"
              required
              error={errors['diagnostics.concernSymptoms']}
            >
              <textarea
                id="diag-concern"
                rows={3}
                value={state.diagnostics.concernSymptoms}
                onChange={(e) =>
                  onUpdateState('diagnostics', {
                    ...state.diagnostics,
                    concernSymptoms: e.target.value,
                  })
                }
                placeholder="e.g. Suspected fracture, persistent cough, lethargy, routine blood panel..."
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="Has a veterinarian recommended the diagnostic test?"
              required
              error={errors['diagnostics.vetRecommended']}
            >
              <ChoicePills
                ariaLabel="Recommended by a veterinarian"
                options={['Yes', 'No'] as const}
                value={state.diagnostics.vetRecommended}
                onChange={(vetRecommended) =>
                  onUpdateState('diagnostics', { ...state.diagnostics, vetRecommended })
                }
                columns="2"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Which diagnostic service is required, if known?"
              required
              error={errors['diagnostics.diagnosticType']}
            >
              <ChoicePills
                ariaLabel="Diagnostic service required"
                options={['X-ray', 'Blood investigation', 'Other', 'Not sure'] as const}
                value={state.diagnostics.diagnosticType}
                onChange={(diagnosticType) =>
                  onUpdateState('diagnostics', { ...state.diagnostics, diagnosticType })
                }
                columns="2"
              />
            </FieldWrapper>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Previous reports available?"
                required
                error={errors['diagnostics.previousReports']}
              >
                <ChoicePills
                  ariaLabel="Previous reports available"
                  options={['Yes', 'No'] as const}
                  value={state.diagnostics.previousReports}
                  onChange={(previousReports) =>
                    onUpdateState('diagnostics', { ...state.diagnostics, previousReports })
                  }
                  columns="2"
                />
              </FieldWrapper>

              <FieldWrapper
                label="Is this related to an ongoing treatment?"
                required
                error={errors['diagnostics.ongoingTreatment']}
              >
                <ChoicePills
                  ariaLabel="Related to ongoing treatment"
                  options={['Yes', 'No'] as const}
                  value={state.diagnostics.ongoingTreatment}
                  onChange={(ongoingTreatment) =>
                    onUpdateState('diagnostics', { ...state.diagnostics, ongoingTreatment })
                  }
                  columns="2"
                />
              </FieldWrapper>
            </div>
          </>
        ) : null}

        {/* F. Surgery Consultation */}
        {svc === 'surgery' ? (
          <>
            <FieldWrapper
              label="What procedure or surgery has been recommended, if known?"
              htmlFor="surg-procedure"
              hint="Our veterinarian will evaluate & discuss all options"
            >
              <input
                id="surg-procedure"
                type="text"
                value={state.surgery.recommendedProcedure}
                onChange={(e) =>
                  onUpdateState('surgery', {
                    ...state.surgery,
                    recommendedProcedure: e.target.value,
                  })
                }
                placeholder="e.g. Spay / neuter, mass removal, wound repair, not yet advised"
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="Has a veterinarian evaluated the pet?"
              required
              error={errors['surgery.vetEvaluated']}
            >
              <ChoicePills
                ariaLabel="Veterinarian evaluated pet"
                options={['Yes', 'No'] as const}
                value={state.surgery.vetEvaluated}
                onChange={(vetEvaluated) =>
                  onUpdateState('surgery', { ...state.surgery, vetEvaluated })
                }
                columns="2"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Briefly describe the medical concern"
              htmlFor="surg-concern"
              required
              error={errors['surgery.medicalConcern']}
            >
              <textarea
                id="surg-concern"
                rows={3}
                value={state.surgery.medicalConcern}
                onChange={(e) =>
                  onUpdateState('surgery', { ...state.surgery, medicalConcern: e.target.value })
                }
                placeholder="Share what prompted the surgical consultation..."
                className={inputBaseClass}
              />
            </FieldWrapper>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Has any diagnostic test already been performed?"
                required
                error={errors['surgery.diagnosticsPerformed']}
              >
                <ChoicePills
                  ariaLabel="Diagnostic test performed"
                  options={['Yes', 'No'] as const}
                  value={state.surgery.diagnosticsPerformed}
                  onChange={(diagnosticsPerformed) =>
                    onUpdateState('surgery', { ...state.surgery, diagnosticsPerformed })
                  }
                  columns="2"
                />
              </FieldWrapper>

              <FieldWrapper
                label="Is the surgery urgent?"
                required
                error={errors['surgery.isUrgent']}
              >
                <ChoicePills
                  ariaLabel="Is surgery urgent"
                  options={['Yes', 'No', 'Not sure'] as const}
                  value={state.surgery.isUrgent}
                  onChange={(isUrgent) =>
                    onUpdateState('surgery', { ...state.surgery, isUrgent })
                  }
                  columns="3"
                />
              </FieldWrapper>
            </div>
          </>
        ) : null}

        {/* G. Deworming */}
        {svc === 'deworming' ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Last deworming date, if known"
                htmlFor="deworm-date"
              >
                <input
                  id="deworm-date"
                  type="text"
                  value={state.deworming.lastDewormingDate}
                  onChange={(e) =>
                    onUpdateState('deworming', {
                      ...state.deworming,
                      lastDewormingDate: e.target.value,
                    })
                  }
                  placeholder="e.g. 3 months ago or Never"
                  className={inputBaseClass}
                />
              </FieldWrapper>

              <FieldWrapper
                label="Pet's approximate weight"
                htmlFor="deworm-weight"
                required
                error={errors['deworming.approximateWeight']}
              >
                <input
                  id="deworm-weight"
                  type="text"
                  value={state.deworming.approximateWeight}
                  onChange={(e) =>
                    onUpdateState('deworming', {
                      ...state.deworming,
                      approximateWeight: e.target.value,
                    })
                  }
                  placeholder="e.g. 12 kg, 850 g, or Not sure"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            </div>

            <FieldWrapper
              label="Is this routine deworming or due to symptoms?"
              required
              error={errors['deworming.reasonType']}
            >
              <ChoicePills
                ariaLabel="Routine or due to symptoms"
                options={['Routine deworming', 'Due to symptoms'] as const}
                value={state.deworming.reasonType}
                onChange={(reasonType) =>
                  onUpdateState('deworming', { ...state.deworming, reasonType })
                }
                columns="2"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Any symptoms such as vomiting, diarrhoea or visible worms?"
              required
              error={errors['deworming.symptoms']}
            >
              <MultiChoicePills
                ariaLabel="Deworming symptoms"
                options={DEWORMING_SYMPTOM_OPTIONS}
                values={state.deworming.symptoms}
                onToggle={toggleDewormingSymptom}
              />
            </FieldWrapper>

            {state.deworming.symptoms.includes('Other') ? (
              <FieldWrapper
                label="Specify other symptom"
                htmlFor="deworm-other-symptom"
              >
                <input
                  id="deworm-other-symptom"
                  type="text"
                  value={state.deworming.otherSymptomNote}
                  onChange={(e) =>
                    onUpdateState('deworming', {
                      ...state.deworming,
                      otherSymptomNote: e.target.value,
                    })
                  }
                  placeholder="Briefly describe what you noticed"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            ) : null}
          </>
        ) : null}

        {/* H. Follow-up Appointment */}
        {svc === 'follow-up' ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldWrapper
                label="Previous visit date"
                htmlFor="follow-prev-date"
                required
                error={errors['followUp.previousVisitDate']}
              >
                <input
                  id="follow-prev-date"
                  type="text"
                  value={state.followUp.previousVisitDate}
                  onChange={(e) =>
                    onUpdateState('followUp', {
                      ...state.followUp,
                      previousVisitDate: e.target.value,
                    })
                  }
                  placeholder="e.g. 12 Dec 2026 or Last week"
                  className={inputBaseClass}
                />
              </FieldWrapper>

              <FieldWrapper
                label="Name of the veterinarian, if known"
                htmlFor="follow-vet-name"
              >
                <input
                  id="follow-vet-name"
                  type="text"
                  value={state.followUp.vetName}
                  onChange={(e) =>
                    onUpdateState('followUp', { ...state.followUp, vetName: e.target.value })
                  }
                  placeholder="e.g. Dr. Abhishek Gupta"
                  className={inputBaseClass}
                />
              </FieldWrapper>
            </div>

            <FieldWrapper
              label="Reason for previous consultation"
              htmlFor="follow-prev-reason"
              required
              error={errors['followUp.previousReason']}
            >
              <input
                id="follow-prev-reason"
                type="text"
                value={state.followUp.previousReason}
                onChange={(e) =>
                  onUpdateState('followUp', { ...state.followUp, previousReason: e.target.value })
                }
                placeholder="e.g. Ear infection treatment, post-surgery suture check"
                className={inputBaseClass}
              />
            </FieldWrapper>

            <FieldWrapper
              label="Is your pet improving?"
              required
              error={errors['followUp.improvingStatus']}
            >
              <ChoicePills
                ariaLabel="Is your pet improving"
                options={['Yes', 'No', 'Symptoms have worsened'] as const}
                value={state.followUp.improvingStatus}
                onChange={(improvingStatus) =>
                  onUpdateState('followUp', { ...state.followUp, improvingStatus })
                }
              />
            </FieldWrapper>

            <FieldWrapper
              label="Any new symptoms since the previous visit?"
              htmlFor="follow-new-symptoms"
            >
              <input
                id="follow-new-symptoms"
                type="text"
                value={state.followUp.newSymptoms}
                onChange={(e) =>
                  onUpdateState('followUp', { ...state.followUp, newSymptoms: e.target.value })
                }
                placeholder="Leave blank or write None if no new symptoms"
                className={inputBaseClass}
              />
            </FieldWrapper>
          </>
        ) : null}
      </div>

      {/* Appointment Date & Time */}
      <div className="space-y-4 rounded-[1.5rem] border border-midnight/10 bg-dawn-50/80 p-3.5 sm:rounded-[1.75rem] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/60">
            Preferred Date &amp; Session
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.7rem] font-extrabold text-midnight/75">
            <Icon name="Clock" size={12} strokeWidth={2.5} />
            Open all 7 days
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldWrapper
            label="Preferred Date"
            htmlFor="booking-pref-date"
            required
            error={errors['schedule.preferredDate']}
          >
            <input
              id="booking-pref-date"
              type="date"
              min={todayISO}
              value={state.schedule.preferredDate}
              onChange={(e) =>
                onUpdateState('schedule', { ...state.schedule, preferredDate: e.target.value })
              }
              className={inputBaseClass}
            />
          </FieldWrapper>

          <FieldWrapper
            label="Preferred Session"
            required
            error={errors['schedule.session']}
          >
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Clinic session">
              {(['morning', 'evening'] as const).map((sessKey) => {
                const sess = CLINIC_SESSIONS[sessKey];
                const selected = state.schedule.session === sessKey;
                return (
                  <button
                    key={sessKey}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSessionChange(sessKey)}
                    className={cn(
                      'rounded-2xl border-2 px-3 py-2.5 text-left transition-all duration-200',
                      selected
                        ? 'border-midnight bg-midnight text-pear shadow-[0_4px_0_#051540]'
                        : 'border-midnight/12 bg-white/85 text-midnight hover:border-midnight/35 hover:bg-white',
                    )}
                  >
                    <span className="block font-display text-[0.9rem] font-bold capitalize">
                      {sessKey}
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 block text-[0.72rem] font-semibold',
                        selected ? 'text-dawn-200' : 'text-midnight/60',
                      )}
                    >
                      {sess.hours}
                    </span>
                  </button>
                );
              })}
            </div>
          </FieldWrapper>
        </div>

        <AnimatePresence>
          {state.schedule.session ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
            >
              <FieldWrapper
                label="Preferred Time Window"
                required
                error={errors['schedule.preferredTime']}
              >
                <ChoicePills
                  ariaLabel="Preferred time window"
                  options={CLINIC_SESSIONS[state.schedule.session].slots}
                  value={state.schedule.preferredTime}
                  onChange={(preferredTime) =>
                    onUpdateState('schedule', { ...state.schedule, preferredTime })
                  }
                />
              </FieldWrapper>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <p className="flex items-start gap-2 rounded-2xl border border-midnight/12 bg-white/80 px-3.5 py-2.5 text-[0.78rem] font-semibold leading-relaxed text-midnight/75">
          <Icon name="Info" size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-midnight" />
          <span>
            Your preferred slot is a request, not a confirmed appointment. Our clinic team will contact you to confirm availability.
          </span>
        </p>
      </div>

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-midnight/15 bg-white/75 px-5 py-3 font-body text-[0.9rem] font-extrabold text-midnight transition-colors hover:border-midnight/35 hover:bg-white"
        >
          <Icon name="ChevronLeft" size={17} strokeWidth={2.5} />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-midnight px-6 py-3.5 font-body text-[0.94rem] font-extrabold text-pear shadow-[0_5px_0_#051540] transition-all hover:-translate-y-0.5 hover:bg-midnight-600 active:translate-y-0.5"
        >
          <span>Review Request</span>
          <Icon name="ArrowRight" size={17} strokeWidth={2.6} />
        </button>
      </div>
    </div>
  );
}
