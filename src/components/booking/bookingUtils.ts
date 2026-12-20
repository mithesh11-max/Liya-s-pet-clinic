import {
  ANIMAL_TYPE_OPTIONS,
  APPOINTMENT_OPTIONS,
  CLINIC_SESSIONS,
} from './bookingConstants';
import type { AnimalType, AppointmentServiceId, BookingState, ValidationErrors } from './bookingTypes';

const CLINIC_WHATSAPP_NUMBER = '918660987779';

export function getTodayLocalISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(iso: string): string {
  if (!iso) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateIndianMobile(raw: string): {
  valid: boolean;
  formatted?: string;
  error?: string;
} {
  const cleaned = raw.replace(/[\s()-]/g, '');
  if (!cleaned) {
    return { valid: false, error: 'Mobile / WhatsApp number is required.' };
  }

  let digits = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
  if (!/^\d+$/.test(digits)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit Indian mobile number (with or without +91).',
    };
  }

  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      error: 'Enter a valid 10-digit Indian mobile number starting with 6–9 (e.g. +91 98765 43210).',
    };
  }

  return {
    valid: true,
    formatted: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
  };
}

export function getServiceLabel(id: AppointmentServiceId | ''): string {
  return APPOINTMENT_OPTIONS.find((item) => item.id === id)?.title ?? '';
}

export function getAnimalLabel(id: AnimalType | ''): string {
  return ANIMAL_TYPE_OPTIONS.find((item) => item.id === id)?.label ?? '';
}

export function getResolvedSpeciesOrBreed(state: BookingState): string {
  const { animalType, breedOrSpecies, birdSpeciesCustom, otherAnimalSpec } = state.pet;
  if (animalType === 'other') return otherAnimalSpec.trim();
  if (animalType === 'bird') {
    if (breedOrSpecies === 'Other') return birdSpeciesCustom.trim();
    return breedOrSpecies.trim();
  }
  return breedOrSpecies.trim();
}

export function getPreferredTimeLabel(state: BookingState): string {
  const { session, preferredTime } = state.schedule;
  if (!session) return '';
  const sessionInfo = CLINIC_SESSIONS[session];
  if (preferredTime) {
    return `${sessionInfo.label} — ${preferredTime}`;
  }
  return `${sessionInfo.label} (${sessionInfo.hours})`;
}

export function validateStep(step: number, state: BookingState): ValidationErrors {
  const errors: ValidationErrors = {};

  if (step === 1) {
    if (!state.service) {
      errors.service = 'Please choose what brings you and your companion to the clinic today.';
    }
    return errors;
  }

  if (step === 2) {
    if (!state.owner.fullName.trim()) {
      errors['owner.fullName'] = "Owner's full name is required.";
    }
    const phoneCheck = validateIndianMobile(state.owner.phone);
    if (!phoneCheck.valid && phoneCheck.error) {
      errors['owner.phone'] = phoneCheck.error;
    }
    if (state.owner.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.owner.email.trim())) {
      errors['owner.email'] = 'Please enter a valid email address or leave it blank.';
    }

    if (!state.pet.name.trim()) {
      errors['pet.name'] = "Your pet's name is required.";
    }
    if (!state.pet.animalType) {
      errors['pet.animalType'] = 'Please select your animal type.';
    } else {
      const type = state.pet.animalType;
      if (type === 'dog' && !state.pet.breedOrSpecies.trim()) {
        errors['pet.breedOrSpecies'] = "Please enter or choose your dog's breed.";
      }
      if (type === 'cat' && !state.pet.breedOrSpecies.trim()) {
        errors['pet.breedOrSpecies'] = "Please enter or choose your cat's breed.";
      }
      if (type === 'rabbit' && !state.pet.breedOrSpecies.trim()) {
        errors['pet.breedOrSpecies'] = "Please enter or choose your rabbit's breed.";
      }
      if (type === 'reptile' && !state.pet.breedOrSpecies.trim()) {
        errors['pet.breedOrSpecies'] = 'Please specify the reptile species.';
      }
      if (type === 'bird') {
        if (!state.pet.breedOrSpecies.trim()) {
          errors['pet.breedOrSpecies'] = 'Please select the bird species.';
        } else if (state.pet.breedOrSpecies === 'Other' && !state.pet.birdSpeciesCustom.trim()) {
          errors['pet.birdSpeciesCustom'] = 'Please specify the bird species.';
        }
      }
      if (type === 'other' && !state.pet.otherAnimalSpec.trim()) {
        errors['pet.otherAnimalSpec'] = 'Please specify the animal type and species.';
      }
    }
    return errors;
  }

  if (step === 3) {
    const service = state.service;

    if (service === 'general-consultation') {
      if (!state.general.examineArea.trim()) {
        errors['general.examineArea'] = 'Please tell us what you would like the vet to examine.';
      }
      if (!state.general.concernDescription.trim()) {
        errors['general.concernDescription'] = 'Please briefly describe the concern.';
      }
      if (!state.general.duration) {
        errors['general.duration'] = 'Please indicate how long this has been happening.';
      }
      if (!state.general.takingMedication) {
        errors['general.takingMedication'] = 'Please select Yes or No.';
      }
      if (!state.general.visitedAnotherVet) {
        errors['general.visitedAnotherVet'] = 'Please select Yes or No.';
      }
    } else if (service === 'avian-exotic') {
      const resolvedSpecies = state.avianExotic.speciesOverride.trim() || getResolvedSpeciesOrBreed(state);
      if (!resolvedSpecies) {
        errors['avianExotic.speciesOverride'] = 'Please specify the bird or exotic animal species.';
      }
      if (!state.avianExotic.mainConcern.trim()) {
        errors['avianExotic.mainConcern'] = 'Please tell us the main concern.';
      }
      if (!state.avianExotic.eatingDrinkingNormally) {
        errors['avianExotic.eatingDrinkingNormally'] = 'Please let us know about eating & drinking.';
      }
      if (!state.avianExotic.duration) {
        errors['avianExotic.duration'] = 'Please select how long this has been happening.';
      }
    } else if (service === 'vaccination') {
      if (!state.vaccination.doseType) {
        errors['vaccination.doseType'] = 'Please select first vaccination, booster or not sure.';
      }
      if (!state.vaccination.recordsAvailable) {
        errors['vaccination.recordsAvailable'] = 'Please let us know if records are available.';
      }
      if (!state.vaccination.currentlyHealthy) {
        errors['vaccination.currentlyHealthy'] = 'Please select whether your pet is currently healthy.';
      }
      if (!state.vaccination.previousReactions) {
        errors['vaccination.previousReactions'] = 'Please select Yes or No.';
      } else if (
        state.vaccination.previousReactions === 'Yes' &&
        !state.vaccination.reactionDetails.trim()
      ) {
        errors['vaccination.reactionDetails'] = 'Please briefly explain the previous reaction.';
      }
    } else if (service === 'grooming') {
      if (state.grooming.groomingTypes.length === 0) {
        errors['grooming.groomingTypes'] = 'Please select at least one grooming service.';
      } else if (
        state.grooming.groomingTypes.includes('Other') &&
        !state.grooming.otherGrooming.trim()
      ) {
        errors['grooming.otherGrooming'] = 'Please specify the grooming service needed.';
      }
      if (!state.grooming.size) {
        errors['grooming.size'] = 'Please select approximate size.';
      }
      if (!state.grooming.skinProblems) {
        errors['grooming.skinProblems'] = 'Please select Yes or No.';
      }
    } else if (service === 'diagnostics') {
      if (!state.diagnostics.concernSymptoms.trim()) {
        errors['diagnostics.concernSymptoms'] = 'Please describe the symptoms or concern.';
      }
      if (!state.diagnostics.vetRecommended) {
        errors['diagnostics.vetRecommended'] = 'Please select Yes or No.';
      }
      if (!state.diagnostics.diagnosticType) {
        errors['diagnostics.diagnosticType'] = 'Please select a diagnostic option or Not sure.';
      }
      if (!state.diagnostics.previousReports) {
        errors['diagnostics.previousReports'] = 'Please select Yes or No.';
      }
      if (!state.diagnostics.ongoingTreatment) {
        errors['diagnostics.ongoingTreatment'] = 'Please select Yes or No.';
      }
    } else if (service === 'surgery') {
      if (!state.surgery.vetEvaluated) {
        errors['surgery.vetEvaluated'] = 'Please select Yes or No.';
      }
      if (!state.surgery.medicalConcern.trim()) {
        errors['surgery.medicalConcern'] = 'Please briefly describe the medical concern.';
      }
      if (!state.surgery.diagnosticsPerformed) {
        errors['surgery.diagnosticsPerformed'] = 'Please select Yes or No.';
      }
      if (!state.surgery.isUrgent) {
        errors['surgery.isUrgent'] = 'Please select Yes, No or Not sure.';
      }
    } else if (service === 'deworming') {
      if (!state.deworming.approximateWeight.trim()) {
        errors['deworming.approximateWeight'] = 'Please enter approximate weight (or type Not sure).';
      }
      if (!state.deworming.reasonType) {
        errors['deworming.reasonType'] = 'Please select routine deworming or due to symptoms.';
      }
      if (state.deworming.symptoms.length === 0) {
        errors['deworming.symptoms'] = 'Please select None or any symptoms observed.';
      }
    } else if (service === 'follow-up') {
      if (!state.followUp.previousVisitDate.trim()) {
        errors['followUp.previousVisitDate'] = 'Please provide the previous visit date (approximate is fine).';
      }
      if (!state.followUp.previousReason.trim()) {
        errors['followUp.previousReason'] = 'Please enter the reason for the previous consultation.';
      }
      if (!state.followUp.improvingStatus) {
        errors['followUp.improvingStatus'] = 'Please let us know how your pet is recovering.';
      }
    }

    // Schedule validation (mandatory for all routine appointments)
    const today = getTodayLocalISO();
    if (!state.schedule.preferredDate) {
      errors['schedule.preferredDate'] = 'Please choose a preferred appointment date.';
    } else if (state.schedule.preferredDate < today) {
      errors['schedule.preferredDate'] = 'Please select today or a future date.';
    }
    if (!state.schedule.session) {
      errors['schedule.session'] = 'Please choose a Morning or Evening session.';
    } else if (!state.schedule.preferredTime) {
      errors['schedule.preferredTime'] = 'Please choose a preferred time window.';
    }

    return errors;
  }

  if (step === 4) {
    Object.assign(errors, validateStep(1, state), validateStep(2, state), validateStep(3, state));
    if (!state.accuracyConfirmed) {
      errors.accuracyConfirmed = 'Please confirm that the information provided is accurate.';
    }
    return errors;
  }

  return errors;
}

export function validateEmergency(state: BookingState): ValidationErrors {
  const errors: ValidationErrors = {};
  const em = state.emergency;

  if (!em.ownerName.trim()) {
    errors['emergency.ownerName'] = 'Your name is required.';
  }
  const phoneCheck = validateIndianMobile(em.callbackNumber);
  if (!phoneCheck.valid && phoneCheck.error) {
    errors['emergency.callbackNumber'] = phoneCheck.error;
  }
  if (!em.animalType) {
    errors['emergency.animalType'] = 'Please select the animal type.';
  }
  if (!em.currentCondition) {
    errors['emergency.currentCondition'] = 'Please select the current condition.';
  }
  if (!em.whatHappened.trim()) {
    errors['emergency.whatHappened'] = 'Please give a brief note on what happened.';
  }
  if (!em.accuracyConfirmed) {
    errors['emergency.accuracyConfirmed'] = 'Please confirm these details are accurate.';
  }

  return errors;
}

export function buildRegularWhatsAppMessage(state: BookingState): string {
  const phoneCheck = validateIndianMobile(state.owner.phone);
  const formattedPhone = phoneCheck.formatted ?? state.owner.phone.trim();
  const speciesOrBreed = getResolvedSpeciesOrBreed(state);
  const animalLabel = getAnimalLabel(state.pet.animalType);

  const lines: string[] = [
    '*NEW APPOINTMENT REQUEST*',
    "*Liya's Animal & Bird Clinic*",
    '',
    '----------------------------',
    '',
    '*OWNER INFORMATION*',
    '',
    `Name: ${state.owner.fullName.trim()}`,
    `Phone: ${formattedPhone}`,
  ];

  if (state.owner.email.trim()) {
    lines.push(`Email: ${state.owner.email.trim()}`);
  }

  lines.push('', '*PET INFORMATION*', '');
  lines.push(`Pet Name: ${state.pet.name.trim()}`);
  lines.push(`Animal: ${animalLabel}`);
  if (speciesOrBreed) {
    lines.push(`Species/Breed: ${speciesOrBreed}`);
  }
  if (state.pet.age.trim()) {
    lines.push(`Age: ${state.pet.age.trim()}`);
  }
  if (state.pet.gender) {
    lines.push(`Gender: ${state.pet.gender}`);
  }
  if (state.pet.animalType === 'bird' && state.pet.numberOfBirds.trim()) {
    lines.push(`Number of Birds: ${state.pet.numberOfBirds.trim()}`);
  }

  lines.push('', '*APPOINTMENT DETAILS*', '');
  lines.push(`Service: ${getServiceLabel(state.service)}`);
  lines.push(`Preferred Date: ${formatDisplayDate(state.schedule.preferredDate)}`);
  lines.push(`Preferred Time: ${getPreferredTimeLabel(state)}`);

  lines.push('', '*SERVICE-SPECIFIC INFORMATION*', '');

  const svc = state.service;
  if (svc === 'general-consultation') {
    lines.push(`Area / Reason to Examine: ${state.general.examineArea.trim()}`);
    lines.push(`Description: ${state.general.concernDescription.trim()}`);
    lines.push(`Duration: ${state.general.duration}`);
    lines.push(`Currently Taking Medication: ${state.general.takingMedication}`);
    lines.push(`Visited Another Vet for This: ${state.general.visitedAnotherVet}`);
  } else if (svc === 'avian-exotic') {
    const avianSpecies = state.avianExotic.speciesOverride.trim() || speciesOrBreed;
    if (avianSpecies) {
      lines.push(`Species: ${avianSpecies}`);
    }
    lines.push(`Main Concern: ${state.avianExotic.mainConcern.trim()}`);
    lines.push(`Eating & Drinking Normally: ${state.avianExotic.eatingDrinkingNormally}`);
    if (state.avianExotic.unusualBehaviour.trim()) {
      lines.push(`Unusual Behaviour / Symptoms: ${state.avianExotic.unusualBehaviour.trim()}`);
    }
    lines.push(`Duration: ${state.avianExotic.duration}`);
    if (state.avianExotic.previousTreatment.trim()) {
      lines.push(`Previous Treatment: ${state.avianExotic.previousTreatment.trim()}`);
    }
    if (state.avianExotic.additionalInfo.trim()) {
      lines.push(`Additional Info: ${state.avianExotic.additionalInfo.trim()}`);
    }
  } else if (svc === 'vaccination') {
    lines.push(`Vaccination Type: ${state.vaccination.doseType}`);
    if (state.vaccination.previousDate.trim()) {
      lines.push(`Previous Vaccination Date: ${state.vaccination.previousDate.trim()}`);
    }
    lines.push(`Records Available: ${state.vaccination.recordsAvailable}`);
    lines.push(`Currently Healthy: ${state.vaccination.currentlyHealthy}`);
    lines.push(`Previous Vaccine Reactions: ${state.vaccination.previousReactions}`);
    if (state.vaccination.previousReactions === 'Yes' && state.vaccination.reactionDetails.trim()) {
      lines.push(`Reaction Details: ${state.vaccination.reactionDetails.trim()}`);
    }
  } else if (svc === 'grooming') {
    const list = state.grooming.groomingTypes.map((item) =>
      item === 'Other' && state.grooming.otherGrooming.trim()
        ? `Other (${state.grooming.otherGrooming.trim()})`
        : item,
    );
    lines.push(`Grooming Services: ${list.join(', ')}`);
    const breed = speciesOrBreed || state.grooming.breedFallback.trim();
    if (breed) {
      lines.push(`Breed / Type: ${breed}`);
    }
    lines.push(`Approximate Size: ${state.grooming.size}`);
    lines.push(`Skin Problems / Wounds / Sensitivities: ${state.grooming.skinProblems}`);
    if (state.grooming.skinProblems === 'Yes' && state.grooming.skinDetails.trim()) {
      lines.push(`Skin Note: ${state.grooming.skinDetails.trim()}`);
    }
  } else if (svc === 'diagnostics') {
    lines.push(`Symptoms / Concern: ${state.diagnostics.concernSymptoms.trim()}`);
    lines.push(`Recommended by a Veterinarian: ${state.diagnostics.vetRecommended}`);
    lines.push(`Diagnostic Required: ${state.diagnostics.diagnosticType}`);
    lines.push(`Previous Reports Available: ${state.diagnostics.previousReports}`);
    lines.push(`Related to Ongoing Treatment: ${state.diagnostics.ongoingTreatment}`);
  } else if (svc === 'surgery') {
    if (state.surgery.recommendedProcedure.trim()) {
      lines.push(`Recommended Procedure: ${state.surgery.recommendedProcedure.trim()}`);
    }
    lines.push(`Evaluated by a Veterinarian: ${state.surgery.vetEvaluated}`);
    lines.push(`Medical Concern: ${state.surgery.medicalConcern.trim()}`);
    lines.push(`Diagnostics Already Performed: ${state.surgery.diagnosticsPerformed}`);
    lines.push(`Urgent: ${state.surgery.isUrgent}`);
  } else if (svc === 'deworming') {
    if (state.deworming.lastDewormingDate.trim()) {
      lines.push(`Last Deworming Date: ${state.deworming.lastDewormingDate.trim()}`);
    }
    lines.push(`Approximate Weight: ${state.deworming.approximateWeight.trim()}`);
    lines.push(`Purpose: ${state.deworming.reasonType}`);
    const symptomList = state.deworming.symptoms.map((item) =>
      item === 'Other' && state.deworming.otherSymptomNote.trim()
        ? `Other (${state.deworming.otherSymptomNote.trim()})`
        : item,
    );
    lines.push(`Symptoms: ${symptomList.join(', ')}`);
  } else if (svc === 'follow-up') {
    lines.push(`Previous Visit Date: ${state.followUp.previousVisitDate.trim()}`);
    lines.push(`Reason for Previous Visit: ${state.followUp.previousReason.trim()}`);
    if (state.followUp.vetName.trim()) {
      lines.push(`Veterinarian Seen: ${state.followUp.vetName.trim()}`);
    }
    lines.push(`Pet Improving: ${state.followUp.improvingStatus}`);
    if (state.followUp.newSymptoms.trim()) {
      lines.push(`New Symptoms: ${state.followUp.newSymptoms.trim()}`);
    }
  }

  lines.push(
    '',
    '----------------------------',
    '',
    'Please contact the owner to confirm the appointment.',
    '',
    'Thank you!',
  );

  return lines.join('\n');
}

export function buildEmergencyWhatsAppMessage(state: BookingState): string {
  const em = state.emergency;
  const phoneCheck = validateIndianMobile(em.callbackNumber);
  const formattedPhone = phoneCheck.formatted ?? em.callbackNumber.trim();
  const animalLabel = getAnimalLabel(em.animalType);

  const lines: string[] = [
    '*URGENT PET CARE REQUEST*',
    '',
    `*Owner:* ${em.ownerName.trim()}`,
    `*Callback Number:* ${formattedPhone}`,
    `*Animal:* ${animalLabel}`,
  ];

  if (em.petName.trim()) {
    lines.push(`*Pet Name:* ${em.petName.trim()}`);
  }
  if (em.speciesOrBreed.trim()) {
    lines.push(`*Species:* ${em.speciesOrBreed.trim()}`);
  }

  lines.push('', '*Emergency:*', em.currentCondition);
  lines.push('', '*Description:*', em.whatHappened.trim());

  if (em.currentLocation.trim()) {
    lines.push('', '*Location:*', em.currentLocation.trim());
  }

  lines.push('', 'Please contact the owner urgently.');

  return lines.join('\n');
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
