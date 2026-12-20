import { useState } from 'react';
import { Icon } from '../ui/Icon';
import {
  buildRegularWhatsAppMessage,
  buildWhatsAppHref,
  formatDisplayDate,
  getAnimalLabel,
  getPreferredTimeLabel,
  getResolvedSpeciesOrBreed,
  getServiceLabel,
  validateIndianMobile,
} from './bookingUtils';
import type { BookingState, ValidationErrors } from './bookingTypes';
import { site } from '../../data/site';

interface Step4ReviewSubmitProps {
  state: BookingState;
  errors: ValidationErrors;
  onToggleAccuracy: (checked: boolean) => void;
  onJumpToStep: (step: number) => void;
  onBack: () => void;
  onSubmitValidate: () => boolean;
  onReset: () => void;
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <dt className="text-[0.76rem] font-bold text-midnight/58">{label}</dt>
      <dd className="font-display text-[0.92rem] font-bold text-midnight sm:text-right">{value}</dd>
    </div>
  );
}

function getMedicalSummaryRows(state: BookingState): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [];
  const svc = state.service;

  if (svc === 'general-consultation') {
    rows.push(
      { label: 'Area / Reason to examine', value: state.general.examineArea },
      { label: 'Description', value: state.general.concernDescription },
      { label: 'Duration', value: state.general.duration },
      { label: 'Taking medication', value: state.general.takingMedication },
      { label: 'Visited another vet', value: state.general.visitedAnotherVet },
    );
  } else if (svc === 'avian-exotic') {
    const sp = state.avianExotic.speciesOverride.trim() || getResolvedSpeciesOrBreed(state);
    if (sp) rows.push({ label: 'Species', value: sp });
    rows.push(
      { label: 'Main concern', value: state.avianExotic.mainConcern },
      { label: 'Eating & drinking normally', value: state.avianExotic.eatingDrinkingNormally },
      ...(state.avianExotic.unusualBehaviour.trim()
        ? [{ label: 'Unusual behaviour', value: state.avianExotic.unusualBehaviour }]
        : []),
      { label: 'Duration', value: state.avianExotic.duration },
      ...(state.avianExotic.previousTreatment.trim()
        ? [{ label: 'Previous treatment', value: state.avianExotic.previousTreatment }]
        : []),
      ...(state.avianExotic.additionalInfo.trim()
        ? [{ label: 'Additional information', value: state.avianExotic.additionalInfo }]
        : []),
    );
  } else if (svc === 'vaccination') {
    rows.push(
      { label: 'Vaccination type', value: state.vaccination.doseType },
      ...(state.vaccination.previousDate.trim()
        ? [{ label: 'Previous vaccination date', value: state.vaccination.previousDate }]
        : []),
      { label: 'Records available', value: state.vaccination.recordsAvailable },
      { label: 'Currently healthy', value: state.vaccination.currentlyHealthy },
      { label: 'Previous vaccine reactions', value: state.vaccination.previousReactions },
      ...(state.vaccination.previousReactions === 'Yes' && state.vaccination.reactionDetails.trim()
        ? [{ label: 'Reaction explanation', value: state.vaccination.reactionDetails }]
        : []),
    );
  } else if (svc === 'grooming') {
    const list = state.grooming.groomingTypes.map((item) =>
      item === 'Other' && state.grooming.otherGrooming.trim()
        ? `Other (${state.grooming.otherGrooming.trim()})`
        : item,
    );
    const breed = getResolvedSpeciesOrBreed(state) || state.grooming.breedFallback.trim();
    rows.push(
      { label: 'Grooming required', value: list.join(', ') },
      ...(breed ? [{ label: 'Breed', value: breed }] : []),
      { label: 'Approximate size', value: state.grooming.size },
      { label: 'Skin problems / sensitivities', value: state.grooming.skinProblems },
      ...(state.grooming.skinProblems === 'Yes' && state.grooming.skinDetails.trim()
        ? [{ label: 'Skin details', value: state.grooming.skinDetails }]
        : []),
    );
  } else if (svc === 'diagnostics') {
    rows.push(
      { label: 'Concern / Symptoms', value: state.diagnostics.concernSymptoms },
      { label: 'Vet recommended', value: state.diagnostics.vetRecommended },
      { label: 'Diagnostic service', value: state.diagnostics.diagnosticType },
      { label: 'Previous reports available', value: state.diagnostics.previousReports },
      { label: 'Ongoing treatment related', value: state.diagnostics.ongoingTreatment },
    );
  } else if (svc === 'surgery') {
    rows.push(
      ...(state.surgery.recommendedProcedure.trim()
        ? [{ label: 'Recommended procedure', value: state.surgery.recommendedProcedure }]
        : []),
      { label: 'Evaluated by a vet', value: state.surgery.vetEvaluated },
      { label: 'Medical concern', value: state.surgery.medicalConcern },
      { label: 'Diagnostics performed', value: state.surgery.diagnosticsPerformed },
      { label: 'Urgent', value: state.surgery.isUrgent },
    );
  } else if (svc === 'deworming') {
    const symptoms = state.deworming.symptoms.map((item) =>
      item === 'Other' && state.deworming.otherSymptomNote.trim()
        ? `Other (${state.deworming.otherSymptomNote.trim()})`
        : item,
    );
    rows.push(
      ...(state.deworming.lastDewormingDate.trim()
        ? [{ label: 'Last deworming date', value: state.deworming.lastDewormingDate }]
        : []),
      { label: 'Approximate weight', value: state.deworming.approximateWeight },
      { label: 'Purpose', value: state.deworming.reasonType },
      { label: 'Symptoms', value: symptoms.join(', ') },
    );
  } else if (svc === 'follow-up') {
    rows.push(
      { label: 'Previous visit date', value: state.followUp.previousVisitDate },
      { label: 'Previous consultation reason', value: state.followUp.previousReason },
      ...(state.followUp.vetName.trim()
        ? [{ label: 'Veterinarian seen', value: state.followUp.vetName }]
        : []),
      { label: 'Pet improving', value: state.followUp.improvingStatus },
      ...(state.followUp.newSymptoms.trim()
        ? [{ label: 'New symptoms', value: state.followUp.newSymptoms }]
        : []),
    );
  }

  return rows.filter((row) => Boolean(row.value));
}

export function Step4ReviewSubmit({
  state,
  errors,
  onToggleAccuracy,
  onJumpToStep,
  onBack,
  onSubmitValidate,
  onReset,
}: Step4ReviewSubmitProps) {
  const [preparing, setPreparing] = useState(false);
  const [launchedUrl, setLaunchedUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [copied, setCopied] = useState(false);

  const phoneFormatted = validateIndianMobile(state.owner.phone).formatted ?? state.owner.phone;
  const speciesOrBreed = getResolvedSpeciesOrBreed(state);
  const medicalRows = getMedicalSummaryRows(state);
  const messagePreview = buildRegularWhatsAppMessage(state);

  const handleSend = () => {
    if (!onSubmitValidate()) return;

    const msg = buildRegularWhatsAppMessage(state);
    if (!msg.trim()) return;
    const href = buildWhatsAppHref(msg);

    setPreparing(true);
    setPopupBlocked(false);

    const opened = window.open(href, '_blank', 'noopener,noreferrer');
    setLaunchedUrl(href);
    setPreparing(false);
    if (!opened) {
      setPopupBlocked(true);
      window.location.assign(href);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="space-y-6 pb-4 sm:pb-0">
      <div>
        <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/55">
          Step 4 · Review &amp; Send on WhatsApp
        </p>
        <h3 className="mt-1.5 font-display text-[1.45rem] font-bold leading-snug text-midnight sm:text-[1.65rem]">
          Review your appointment details
        </h3>
        <p className="mt-1 text-[0.86rem] font-semibold text-midnight/65">
          Everything will be pre-filled in WhatsApp for you to review and press SEND.
        </p>
      </div>

      {/* Section cards */}
      <div className="space-y-3.5">
        {/* Owner Details */}
        <div className="rounded-[1.5rem] border border-midnight/12 bg-white/80 p-4">
          <div className="mb-2 flex items-center justify-between border-b border-midnight/8 pb-2">
            <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-midnight/60">
              Owner Details
            </p>
            <button
              type="button"
              onClick={() => onJumpToStep(2)}
              className="inline-flex items-center gap-1 rounded-full bg-dawn-100 px-2.5 py-1 text-[0.72rem] font-extrabold text-midnight hover:bg-dawn-200"
            >
              <Icon name="Pencil" size={11} strokeWidth={2.6} />
              Edit
            </button>
          </div>
          <dl className="divide-y divide-midnight/6">
            <SummaryRow label="Name" value={state.owner.fullName.trim()} />
            <SummaryRow label="Phone / WhatsApp" value={phoneFormatted} />
            {state.owner.email.trim() ? <SummaryRow label="Email" value={state.owner.email.trim()} /> : null}
          </dl>
        </div>

        {/* Pet Details */}
        <div className="rounded-[1.5rem] border border-midnight/12 bg-white/80 p-4">
          <div className="mb-2 flex items-center justify-between border-b border-midnight/8 pb-2">
            <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-midnight/60">
              Pet Details
            </p>
            <button
              type="button"
              onClick={() => onJumpToStep(2)}
              className="inline-flex items-center gap-1 rounded-full bg-dawn-100 px-2.5 py-1 text-[0.72rem] font-extrabold text-midnight hover:bg-dawn-200"
            >
              <Icon name="Pencil" size={11} strokeWidth={2.6} />
              Edit
            </button>
          </div>
          <dl className="divide-y divide-midnight/6">
            <SummaryRow label="Pet Name" value={state.pet.name.trim()} />
            <SummaryRow label="Animal Type" value={getAnimalLabel(state.pet.animalType)} />
            {speciesOrBreed ? <SummaryRow label="Breed / Species" value={speciesOrBreed} /> : null}
            {state.pet.age.trim() ? <SummaryRow label="Age" value={state.pet.age.trim()} /> : null}
            {state.pet.gender ? <SummaryRow label="Gender" value={state.pet.gender} /> : null}
            {state.pet.animalType === 'bird' && state.pet.numberOfBirds.trim() ? (
              <SummaryRow label="Number of Birds" value={state.pet.numberOfBirds.trim()} />
            ) : null}
          </dl>
        </div>

        {/* Appointment Details */}
        <div className="rounded-[1.5rem] border border-midnight/12 bg-white/80 p-4">
          <div className="mb-2 flex items-center justify-between border-b border-midnight/8 pb-2">
            <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-midnight/60">
              Appointment Details
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => onJumpToStep(1)}
                className="inline-flex items-center gap-1 rounded-full bg-dawn-100 px-2.5 py-1 text-[0.72rem] font-extrabold text-midnight hover:bg-dawn-200"
              >
                <Icon name="Pencil" size={11} strokeWidth={2.6} />
                Service
              </button>
              <button
                type="button"
                onClick={() => onJumpToStep(3)}
                className="inline-flex items-center gap-1 rounded-full bg-dawn-100 px-2.5 py-1 text-[0.72rem] font-extrabold text-midnight hover:bg-dawn-200"
              >
                <Icon name="Pencil" size={11} strokeWidth={2.6} />
                Date/Time
              </button>
            </div>
          </div>
          <dl className="divide-y divide-midnight/6">
            <SummaryRow label="Selected Service" value={getServiceLabel(state.service)} />
            <SummaryRow label="Preferred Date" value={formatDisplayDate(state.schedule.preferredDate)} />
            <SummaryRow label="Preferred Time" value={getPreferredTimeLabel(state)} />
          </dl>
        </div>

        {/* Medical Details */}
        <div className="rounded-[1.5rem] border border-midnight/12 bg-white/80 p-4">
          <div className="mb-2 flex items-center justify-between border-b border-midnight/8 pb-2">
            <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-midnight/60">
              Medical &amp; Visit Details
            </p>
            <button
              type="button"
              onClick={() => onJumpToStep(3)}
              className="inline-flex items-center gap-1 rounded-full bg-dawn-100 px-2.5 py-1 text-[0.72rem] font-extrabold text-midnight hover:bg-dawn-200"
            >
              <Icon name="Pencil" size={11} strokeWidth={2.6} />
              Edit
            </button>
          </div>
          <dl className="divide-y divide-midnight/6">
            {medicalRows.map((row) => (
              <SummaryRow key={row.label} label={row.label} value={row.value} />
            ))}
          </dl>
        </div>
      </div>

      {/* Accuracy Checkbox */}
      <div className="space-y-2 rounded-2xl border border-midnight/15 bg-dawn-50 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={state.accuracyConfirmed}
            onChange={(e) => onToggleAccuracy(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-midnight text-midnight accent-midnight"
          />
          <span className="text-[0.86rem] font-bold leading-snug text-midnight">
            I confirm that the information provided is accurate.
          </span>
        </label>
        {errors.accuracyConfirmed ? (
          <p role="alert" className="flex items-center gap-1.5 text-[0.78rem] font-extrabold text-midnight">
            <Icon name="AlertCircle" size={14} strokeWidth={2.5} />
            {errors.accuracyConfirmed}
          </p>
        ) : null}
        <p className="text-[0.74rem] font-semibold leading-relaxed text-midnight/65">
          Your information will be shared with Liya&rsquo;s Animal &amp; Bird Clinic through WhatsApp solely to handle your appointment request. An appointment is only confirmed after our clinic team responds.
        </p>
      </div>

      {/* Post-open guidance & fallback */}
      {launchedUrl ? (
        <div className="space-y-3 rounded-[1.6rem] border-2 border-midnight bg-dawn-100 p-4 text-midnight">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-midnight text-pear">
              <Icon name="MessageCircle" size={18} strokeWidth={2.5} />
            </span>
            <div>
              <p className="font-display text-[1rem] font-bold leading-snug">
                {popupBlocked
                  ? 'Could not open WhatsApp automatically — use the direct button or copy your message below.'
                  : 'WhatsApp message prepared — press SEND inside WhatsApp to deliver your request.'}
              </p>
              <p className="mt-1 text-[0.8rem] font-semibold text-midnight/75">
                Please note: Opening WhatsApp does not automatically book or confirm a slot. Our team will message or call you once reviewed.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={launchedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-midnight px-4 py-2.5 text-[0.82rem] font-extrabold text-pear hover:bg-midnight-600"
            >
              <Icon name="ExternalLink" size={15} strokeWidth={2.5} />
              Open WhatsApp Again
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-midnight/25 bg-white px-4 py-2.5 text-[0.82rem] font-extrabold text-midnight hover:bg-pear"
            >
              <Icon name={copied ? 'Check' : 'Copy'} size={15} strokeWidth={2.5} />
              {copied ? 'Copied Message' : 'Copy Message'}
            </button>
            <a
              href={site.phonePrimaryHref}
              className="inline-flex items-center gap-2 rounded-xl border border-midnight/25 bg-white px-4 py-2.5 text-[0.82rem] font-extrabold text-midnight hover:bg-pear"
            >
              <Icon name="Phone" size={15} strokeWidth={2.5} />
              Call {site.phonePrimary}
            </a>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[0.76rem] font-extrabold text-midnight/70 underline hover:text-midnight"
          >
            <Icon name="RotateCcw" size={13} strokeWidth={2.5} />
            Start another appointment request
          </button>
        </div>
      ) : null}

      {/* Actions (sticky on small screens for effortless WhatsApp submit) */}
      <div className="sticky bottom-3 z-20 flex flex-col-reverse gap-3 rounded-2xl border border-midnight/12 bg-pear/95 p-3 shadow-lg backdrop-blur sm:static sm:flex-row sm:items-center sm:justify-between sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-midnight/15 bg-white/85 px-5 py-3 font-body text-[0.9rem] font-extrabold text-midnight transition-colors hover:border-midnight/35 hover:bg-white"
        >
          <Icon name="ChevronLeft" size={17} strokeWidth={2.5} />
          <span>Back</span>
        </button>

        <button
          type="button"
          disabled={preparing}
          onClick={handleSend}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-midnight px-6 py-3.5 font-body text-[0.96rem] font-extrabold text-pear shadow-[0_6px_0_#051540] transition-all hover:-translate-y-0.5 hover:bg-midnight-600 active:translate-y-0.5 disabled:opacity-70 sm:w-auto"
        >
          {preparing ? (
            <>
              <Icon name="Loader2" size={18} strokeWidth={2.5} className="animate-spin" />
              <span>Preparing WhatsApp Message...</span>
            </>
          ) : (
            <>
              <Icon name="MessageCircle" size={18} strokeWidth={2.5} />
              <span>Send Appointment Request on WhatsApp</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
