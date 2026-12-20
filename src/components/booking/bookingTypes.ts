export type AppointmentServiceId =
  | 'general-consultation'
  | 'avian-exotic'
  | 'vaccination'
  | 'grooming'
  | 'diagnostics'
  | 'surgery'
  | 'deworming'
  | 'follow-up'
  | 'emergency';

export type AnimalType =
  | 'dog'
  | 'cat'
  | 'bird'
  | 'rabbit'
  | 'turtle'
  | 'tortoise'
  | 'reptile'
  | 'other';

export type YesNo = 'Yes' | 'No';
export type YesNoUnsure = 'Yes' | 'No' | 'Not sure';
export type SessionId = 'morning' | 'evening';

export interface GeneralConsultationData {
  examineArea: string;
  concernDescription: string;
  duration: string;
  takingMedication: YesNo | '';
  visitedAnotherVet: YesNo | '';
}

export interface AvianExoticData {
  speciesOverride: string;
  mainConcern: string;
  eatingDrinkingNormally: 'Yes' | 'No' | 'Less than usual' | 'Not sure' | '';
  unusualBehaviour: string;
  duration: string;
  previousTreatment: string;
  additionalInfo: string;
}

export interface VaccinationData {
  doseType: 'First vaccination' | 'Booster' | 'Not sure' | '';
  previousDate: string;
  recordsAvailable: YesNo | '';
  currentlyHealthy: YesNoUnsure | '';
  previousReactions: YesNo | '';
  reactionDetails: string;
}

export interface GroomingData {
  groomingTypes: string[];
  otherGrooming: string;
  breedFallback: string;
  size: 'Small' | 'Medium' | 'Large' | '';
  skinProblems: YesNo | '';
  skinDetails: string;
}

export interface DiagnosticsData {
  concernSymptoms: string;
  vetRecommended: YesNo | '';
  diagnosticType: 'X-ray' | 'Blood investigation' | 'Other' | 'Not sure' | '';
  previousReports: YesNo | '';
  ongoingTreatment: YesNo | '';
}

export interface SurgeryData {
  recommendedProcedure: string;
  vetEvaluated: YesNo | '';
  medicalConcern: string;
  diagnosticsPerformed: YesNo | '';
  isUrgent: YesNoUnsure | '';
}

export interface DewormingData {
  lastDewormingDate: string;
  approximateWeight: string;
  reasonType: 'Routine deworming' | 'Due to symptoms' | '';
  symptoms: string[];
  otherSymptomNote: string;
}

export interface FollowUpData {
  previousVisitDate: string;
  previousReason: string;
  vetName: string;
  improvingStatus: 'Yes' | 'No' | 'Symptoms have worsened' | '';
  newSymptoms: string;
}

export interface EmergencyData {
  ownerName: string;
  callbackNumber: string;
  animalType: AnimalType | '';
  petName: string;
  speciesOrBreed: string;
  whatHappened: string;
  currentCondition: string;
  currentLocation: string;
  accuracyConfirmed: boolean;
}

export interface BookingState {
  service: AppointmentServiceId | '';
  owner: {
    fullName: string;
    phone: string;
    email: string;
  };
  pet: {
    name: string;
    animalType: AnimalType | '';
    breedOrSpecies: string;
    birdSpeciesCustom: string;
    otherAnimalSpec: string;
    age: string;
    gender: 'Male' | 'Female' | 'Unknown' | '';
    numberOfBirds: string;
  };
  schedule: {
    preferredDate: string;
    session: SessionId | '';
    preferredTime: string;
  };
  general: GeneralConsultationData;
  avianExotic: AvianExoticData;
  vaccination: VaccinationData;
  grooming: GroomingData;
  diagnostics: DiagnosticsData;
  surgery: SurgeryData;
  deworming: DewormingData;
  followUp: FollowUpData;
  emergency: EmergencyData;
  accuracyConfirmed: boolean;
}

export type ValidationErrors = Record<string, string>;
