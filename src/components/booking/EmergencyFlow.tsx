import { useState } from 'react';
import { Icon } from '../ui/Icon';
import { ANIMAL_TYPE_OPTIONS, EMERGENCY_CONDITION_OPTIONS } from './bookingConstants';
import { ChoicePills, FieldWrapper, inputBaseClass } from './BookingFields';
import {
  buildEmergencyWhatsAppMessage,
  buildWhatsAppHref,
  getAnimalLabel,
  validateIndianMobile,
} from './bookingUtils';
import type { AnimalType, BookingState, ValidationErrors } from './bookingTypes';
import { site, whatsappUrl } from '../../data/site';
import { cn } from '../../lib/utils';

interface EmergencyFlowProps {
  state: BookingState;
  errors: ValidationErrors;
  onUpdateEmergency: (patch: Partial<BookingState['emergency']>) => void;
  onValidateAndSend: () => boolean;
  onBackToServices: () => void;
}

export function EmergencyFlow({
  state,
  errors,
  onUpdateEmergency,
  onValidateAndSend,
  onBackToServices,
}: EmergencyFlowProps) {
  const em = state.emergency;
  const [preparing, setPreparing] = useState(false);
  const [launchedUrl, setLaunchedUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [copied, setCopied] = useState(false);

  const previewMsg = buildEmergencyWhatsAppMessage(state);

  const handleSendEmergency = () => {
    if (!onValidateAndSend()) return;
    const msg = buildEmergencyWhatsAppMessage(state);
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
      await navigator.clipboard.writeText(previewMsg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const hasEnoughForSummary =
    Boolean(em.ownerName.trim()) &&
    Boolean(em.callbackNumber.trim()) &&
    Boolean(em.animalType) &&
    Boolean(em.currentCondition) &&
    Boolean(em.whatHappened.trim());

  return (
    <div className="space-y-6">
      {/* Immediate Emergency Alert Banner */}
      <div className="rounded-[1.75rem] border-2 border-midnight bg-midnight p-5 text-pear shadow-clay-md">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-dawn-200 text-midnight">
            <Icon name="AlertTriangle" size={20} strokeWidth={2.5} />
          </span>
          <div>
            <h3 className="font-display text-[1.4rem] font-bold leading-tight text-pear sm:text-[1.6rem]">
              Is your pet in an emergency?
            </h3>
            <p className="mt-1.5 text-[0.88rem] font-semibold leading-relaxed text-pear/85">
              If your pet is struggling to breathe, unconscious, experiencing severe bleeding, having seizures or showing signs of serious distress, please call the clinic immediately. Do not wait for an online booking.
            </p>
          </div>
        </div>

        {/* Immediate Actions */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <a
            href={site.phonePrimaryHref}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-dawn-200 px-5 py-3.5 font-body text-[0.94rem] font-extrabold text-midnight shadow-[0_4px_0_#8FB8F2] transition-transform hover:-translate-y-0.5"
          >
            <Icon name="Phone" size={18} strokeWidth={2.6} />
            <span>CALL CLINIC NOW · {site.phonePrimary}</span>
          </a>
          <a
            href={whatsappUrl('URGENT: My pet needs immediate veterinary help. Please assist.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-pear/35 bg-white/10 px-5 py-3.5 font-body text-[0.94rem] font-extrabold text-pear transition-colors hover:bg-pear hover:text-midnight"
          >
            <Icon name="MessageCircle" size={18} strokeWidth={2.5} />
            <span>WhatsApp Clinic</span>
          </a>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.78rem] font-bold text-dawn-200">
          <span>
            Secondary Phone:{' '}
            <a href={site.phoneSecondaryHref} className="underline hover:text-pear">
              {site.phoneSecondary}
            </a>
          </span>
          <span>Neighbourhood clinic hours: {site.hours.morning} &amp; {site.hours.evening}</span>
        </div>
      </div>

      {/* Warning Notice */}
      <p className="flex items-start gap-2.5 rounded-2xl border-2 border-midnight/25 bg-dawn-100 px-4 py-3 text-[0.82rem] font-extrabold leading-relaxed text-midnight">
        <Icon name="AlertCircle" size={18} strokeWidth={2.5} className="mt-0.5 shrink-0" />
        <span>
          Submitting this form does not alert the veterinarian automatically. Please CALL the clinic immediately for urgent assistance.
        </span>
      </p>

      {/* Fast 20-30s Essential Intake Only */}
      <div className="space-y-4 rounded-[1.5rem] border border-midnight/12 bg-white/65 p-3.5 sm:rounded-[1.75rem] sm:p-5">
        <div className="flex items-center justify-between">
          <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/60">
            Essential Urgent Note (Takes ~20 seconds)
          </p>
          <span className="rounded-full bg-dawn-100 px-2.5 py-0.5 text-[0.68rem] font-extrabold text-midnight">
            Short Form
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldWrapper
            label="Owner's Name"
            htmlFor="em-owner-name"
            required
            error={errors['emergency.ownerName']}
          >
            <input
              id="em-owner-name"
              type="text"
              value={em.ownerName}
              onChange={(e) => onUpdateEmergency({ ownerName: e.target.value })}
              placeholder="Your name"
              className={inputBaseClass}
            />
          </FieldWrapper>

          <FieldWrapper
            label="Callback Number"
            htmlFor="em-callback"
            required
            error={errors['emergency.callbackNumber']}
          >
            <input
              id="em-callback"
              type="tel"
              inputMode="tel"
              value={em.callbackNumber}
              onChange={(e) => onUpdateEmergency({ callbackNumber: e.target.value })}
              placeholder="+91 98765 43210"
              className={inputBaseClass}
            />
          </FieldWrapper>
        </div>

        <FieldWrapper
          label="Animal Type"
          required
          error={errors['emergency.animalType']}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Animal type">
            {ANIMAL_TYPE_OPTIONS.map((item) => {
              const selected = em.animalType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onUpdateEmergency({ animalType: item.id as AnimalType })}
                  className={cn(
                    'flex min-h-[46px] items-center gap-2 rounded-2xl border-2 px-3 py-2 text-left text-[0.84rem] font-extrabold transition-all',
                    selected
                      ? 'border-midnight bg-midnight text-pear'
                      : 'border-midnight/12 bg-white/85 text-midnight hover:border-midnight/35',
                  )}
                >
                  <Icon name={item.icon} size={16} strokeWidth={2.4} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </FieldWrapper>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldWrapper label="Pet's Name" htmlFor="em-pet-name">
            <input
              id="em-pet-name"
              type="text"
              value={em.petName}
              onChange={(e) => onUpdateEmergency({ petName: e.target.value })}
              placeholder="If named"
              className={inputBaseClass}
            />
          </FieldWrapper>

          <FieldWrapper label="Species / Breed" htmlFor="em-species">
            <input
              id="em-species"
              type="text"
              value={em.speciesOrBreed}
              onChange={(e) => onUpdateEmergency({ speciesOrBreed: e.target.value })}
              placeholder="e.g. Golden Retriever, Cockatiel"
              className={inputBaseClass}
            />
          </FieldWrapper>
        </div>

        <FieldWrapper
          label="Current condition"
          required
          error={errors['emergency.currentCondition']}
        >
          <ChoicePills
            ariaLabel="Current emergency condition"
            options={EMERGENCY_CONDITION_OPTIONS}
            value={em.currentCondition}
            onChange={(currentCondition) => onUpdateEmergency({ currentCondition })}
          />
        </FieldWrapper>

        <FieldWrapper
          label="What happened?"
          htmlFor="em-what-happened"
          required
          error={errors['emergency.whatHappened']}
        >
          <textarea
            id="em-what-happened"
            rows={2}
            value={em.whatHappened}
            onChange={(e) => onUpdateEmergency({ whatHappened: e.target.value })}
            placeholder="Brief note: e.g. Fell from balcony 15 mins ago, breathing fast..."
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper label="Current location" htmlFor="em-location" hint="Helps us guide arrival">
          <input
            id="em-location"
            type="text"
            value={em.currentLocation}
            onChange={(e) => onUpdateEmergency({ currentLocation: e.target.value })}
            placeholder="e.g. Kothanur, Hennur Main Road (10 mins away)"
            className={inputBaseClass}
          />
        </FieldWrapper>
      </div>

      {/* Shorter Emergency Summary Preview */}
      {hasEnoughForSummary ? (
        <div className="rounded-[1.5rem] border border-midnight/15 bg-white/85 p-4">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-midnight/55">
            Urgent Summary Ready for WhatsApp
          </p>
          <dl className="mt-2 grid gap-1.5 text-[0.84rem] sm:grid-cols-2">
            <div>
              <dt className="inline font-bold text-midnight/55">Owner: </dt>
              <dd className="inline font-extrabold text-midnight">{em.ownerName.trim()}</dd>
            </div>
            <div>
              <dt className="inline font-bold text-midnight/55">Callback: </dt>
              <dd className="inline font-extrabold text-midnight">
                {validateIndianMobile(em.callbackNumber).formatted ?? em.callbackNumber.trim()}
              </dd>
            </div>
            <div>
              <dt className="inline font-bold text-midnight/55">Animal: </dt>
              <dd className="inline font-extrabold text-midnight">
                {[getAnimalLabel(em.animalType), em.petName.trim(), em.speciesOrBreed.trim()]
                  .filter(Boolean)
                  .join(' · ')}
              </dd>
            </div>
            <div>
              <dt className="inline font-bold text-midnight/55">Condition: </dt>
              <dd className="inline font-extrabold text-midnight">{em.currentCondition}</dd>
            </div>
          </dl>
        </div>
      ) : null}

      {/* Confirmation + Privacy */}
      <div className="space-y-2 rounded-2xl border border-midnight/15 bg-dawn-50 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={em.accuracyConfirmed}
            onChange={(e) => onUpdateEmergency({ accuracyConfirmed: e.target.checked })}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-2 border-midnight text-midnight accent-midnight"
          />
          <span className="text-[0.86rem] font-bold leading-snug text-midnight">
            I confirm that the information provided is accurate.
          </span>
        </label>
        {errors['emergency.accuracyConfirmed'] ? (
          <p role="alert" className="flex items-center gap-1.5 text-[0.78rem] font-extrabold text-midnight">
            <Icon name="AlertCircle" size={14} strokeWidth={2.5} />
            {errors['emergency.accuracyConfirmed']}
          </p>
        ) : null}
        <p className="text-[0.74rem] font-semibold text-midnight/65">
          Your information will be shared with Liya&rsquo;s Animal &amp; Bird Clinic through WhatsApp solely to handle your urgent care request. Please call {site.phonePrimary} immediately alongside sending this note.
        </p>
      </div>

      {/* Post-launch guidance + fallback */}
      {launchedUrl ? (
        <div className="space-y-3 rounded-[1.5rem] border-2 border-midnight bg-dawn-100 p-4 text-midnight">
          <p className="font-display text-[0.98rem] font-bold">
            {popupBlocked
              ? 'WhatsApp could not open automatically — tap Open WhatsApp below or call us right now.'
              : 'WhatsApp opened with your urgent details — tap SEND inside WhatsApp and call the clinic immediately.'}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={site.phonePrimaryHref}
              className="inline-flex items-center gap-2 rounded-xl bg-midnight px-4 py-2.5 text-[0.82rem] font-extrabold text-pear"
            >
              <Icon name="Phone" size={15} strokeWidth={2.5} />
              Call {site.phonePrimary}
            </a>
            <a
              href={launchedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-midnight/25 bg-white px-4 py-2.5 text-[0.82rem] font-extrabold text-midnight"
            >
              <Icon name="ExternalLink" size={15} strokeWidth={2.5} />
              Open WhatsApp Again
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-midnight/25 bg-white px-4 py-2.5 text-[0.82rem] font-extrabold text-midnight"
            >
              <Icon name={copied ? 'Check' : 'Copy'} size={15} strokeWidth={2.5} />
              {copied ? 'Copied' : 'Copy Urgent Note'}
            </button>
          </div>
        </div>
      ) : null}

      {/* Actions */}
      <div className="sticky bottom-3 z-20 flex flex-col-reverse gap-3 rounded-2xl border border-midnight/12 bg-pear/95 p-3 shadow-lg backdrop-blur sm:static sm:flex-row sm:items-center sm:justify-between sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
        <button
          type="button"
          onClick={onBackToServices}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-midnight/15 bg-white/85 px-5 py-3 font-body text-[0.9rem] font-extrabold text-midnight transition-colors hover:bg-white"
        >
          <Icon name="ChevronLeft" size={17} strokeWidth={2.5} />
          <span>Back to Visit Types</span>
        </button>

        <button
          type="button"
          disabled={preparing}
          onClick={handleSendEmergency}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-midnight px-6 py-3.5 font-body text-[0.95rem] font-extrabold text-pear shadow-[0_6px_0_#051540] transition-all hover:-translate-y-0.5 hover:bg-midnight-600 disabled:opacity-70 sm:w-auto"
        >
          {preparing ? (
            <>
              <Icon name="Loader2" size={18} strokeWidth={2.5} className="animate-spin" />
              <span>Preparing Urgent WhatsApp Note...</span>
            </>
          ) : (
            <>
              <Icon name="MessageCircle" size={18} strokeWidth={2.5} />
              <span>Send Urgent Request on WhatsApp</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
