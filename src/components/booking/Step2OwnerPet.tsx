import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import {
  ANIMAL_TYPE_OPTIONS,
  BIRD_SPECIES_OPTIONS,
  CAT_BREED_SUGGESTIONS,
  DOG_BREED_SUGGESTIONS,
  RABBIT_BREED_SUGGESTIONS,
} from './bookingConstants';
import { ChoicePills, FieldWrapper, inputBaseClass } from './BookingFields';
import type { AnimalType, BookingState, ValidationErrors } from './bookingTypes';
import { cn } from '../../lib/utils';

interface Step2OwnerPetProps {
  state: BookingState;
  errors: ValidationErrors;
  onUpdateOwner: (patch: Partial<BookingState['owner']>) => void;
  onUpdatePet: (patch: Partial<BookingState['pet']>) => void;
  onBack: () => void;
  onNext: () => void;
}

export function Step2OwnerPet({
  state,
  errors,
  onUpdateOwner,
  onUpdatePet,
  onBack,
  onNext,
}: Step2OwnerPetProps) {
  const { owner, pet } = state;

  const handleAnimalSelect = (animalType: AnimalType) => {
    onUpdatePet({
      animalType,
      breedOrSpecies: '',
      birdSpeciesCustom: '',
      otherAnimalSpec: '',
      numberOfBirds: animalType === 'bird' ? pet.numberOfBirds : '',
    });
  };

  const breedSuggestions =
    pet.animalType === 'dog'
      ? DOG_BREED_SUGGESTIONS
      : pet.animalType === 'cat'
        ? CAT_BREED_SUGGESTIONS
        : pet.animalType === 'rabbit'
          ? RABBIT_BREED_SUGGESTIONS
          : [];

  return (
    <div className="space-y-7">
      <div>
        <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/55">
          Step 2 · Owner &amp; Pet Information
        </p>
        <h3 className="mt-1.5 font-display text-[1.45rem] font-bold leading-snug text-midnight sm:text-[1.65rem]">
          Who should we contact &amp; who is visiting?
        </h3>
      </div>

      {/* Owner details */}
      <div className="space-y-4 rounded-[1.5rem] border border-midnight/10 bg-white/55 p-3.5 sm:rounded-[1.75rem] sm:p-5">
        <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/60">
          Owner Details
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldWrapper
            label="Owner's Full Name"
            htmlFor="booking-owner-name"
            required
            error={errors['owner.fullName']}
          >
            <input
              id="booking-owner-name"
              type="text"
              autoComplete="name"
              value={owner.fullName}
              onChange={(e) => onUpdateOwner({ fullName: e.target.value })}
              placeholder="Your full name"
              className={inputBaseClass}
            />
          </FieldWrapper>

          <FieldWrapper
            label="Mobile / WhatsApp Number"
            htmlFor="booking-owner-phone"
            required
            hint="+91 supported"
            error={errors['owner.phone']}
          >
            <input
              id="booking-owner-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={owner.phone}
              onChange={(e) => onUpdateOwner({ phone: e.target.value })}
              placeholder="+91 98765 43210"
              className={inputBaseClass}
            />
          </FieldWrapper>
        </div>

        <FieldWrapper
          label="Email Address"
          htmlFor="booking-owner-email"
          hint="Only if you'd like to share one"
          error={errors['owner.email']}
        >
          <input
            id="booking-owner-email"
            type="email"
            autoComplete="email"
            value={owner.email}
            onChange={(e) => onUpdateOwner({ email: e.target.value })}
            placeholder="name@example.com"
            className={inputBaseClass}
          />
        </FieldWrapper>
      </div>

      {/* Pet details */}
      <div className="space-y-4 rounded-[1.5rem] border border-midnight/10 bg-white/55 p-3.5 sm:rounded-[1.75rem] sm:p-5">
        <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.16em] text-midnight/60">
          Pet Information
        </p>

        <FieldWrapper
          label="Pet's Name"
          htmlFor="booking-pet-name"
          required
          error={errors['pet.name']}
        >
          <input
            id="booking-pet-name"
            type="text"
            value={pet.name}
            onChange={(e) => onUpdatePet({ name: e.target.value })}
            placeholder="e.g. Leo, Rio, Oreo..."
            className={inputBaseClass}
          />
        </FieldWrapper>

        <FieldWrapper
          label="Animal Type"
          required
          error={errors['pet.animalType']}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Animal type">
            {ANIMAL_TYPE_OPTIONS.map((item) => {
              const selected = pet.animalType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleAnimalSelect(item.id)}
                  className={cn(
                    'flex min-h-[48px] items-center gap-2 rounded-2xl border-2 px-2.5 py-2 text-left transition-all duration-200 sm:min-h-[52px] sm:gap-2.5 sm:px-3 sm:py-2.5',
                    selected
                      ? 'border-midnight bg-midnight text-pear shadow-[0_4px_0_#051540]'
                      : 'border-midnight/12 bg-white/85 text-midnight hover:border-midnight/35 hover:bg-white',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
                      selected ? 'bg-dawn-200 text-midnight' : 'bg-dawn-100 text-midnight',
                    )}
                  >
                    <Icon name={item.icon} size={17} strokeWidth={2.4} />
                  </span>
                  <span className="font-display text-[0.9rem] font-bold leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>
        </FieldWrapper>

        {/* Dynamic species / breed / age / gender */}
        <AnimatePresence mode="wait">
          {pet.animalType ? (
            <motion.div
              key={pet.animalType}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-4 rounded-2xl border border-midnight/12 bg-dawn-50/75 p-4"
            >
              {(pet.animalType === 'dog' || pet.animalType === 'cat' || pet.animalType === 'rabbit') ? (
                <FieldWrapper
                  label={`${pet.animalType === 'dog' ? 'Dog' : pet.animalType === 'cat' ? 'Cat' : 'Rabbit'} Breed`}
                  htmlFor="booking-breed"
                  required
                  hint="Pick or type breed"
                  error={errors['pet.breedOrSpecies']}
                >
                  <input
                    id="booking-breed"
                    type="text"
                    list={`breed-list-${pet.animalType}`}
                    value={pet.breedOrSpecies}
                    onChange={(e) => onUpdatePet({ breedOrSpecies: e.target.value })}
                    placeholder={
                      pet.animalType === 'dog'
                        ? 'e.g. Golden Retriever, Indie, Shih Tzu'
                        : pet.animalType === 'cat'
                          ? 'e.g. Persian, Indie / Domestic Shorthair'
                          : 'e.g. Holland Lop, Indian Domestic'
                    }
                    className={inputBaseClass}
                  />
                  <datalist id={`breed-list-${pet.animalType}`}>
                    {breedSuggestions.map((breed) => (
                      <option key={breed} value={breed} />
                    ))}
                  </datalist>
                </FieldWrapper>
              ) : null}

              {pet.animalType === 'bird' ? (
                <>
                  <FieldWrapper
                    label="Bird Species"
                    htmlFor="booking-bird-species"
                    required
                    error={errors['pet.breedOrSpecies']}
                  >
                    <select
                      id="booking-bird-species"
                      value={pet.breedOrSpecies}
                      onChange={(e) => onUpdatePet({ breedOrSpecies: e.target.value })}
                      className={inputBaseClass}
                    >
                      <option value="">Select bird species...</option>
                      {BIRD_SPECIES_OPTIONS.map((sp) => (
                        <option key={sp} value={sp}>
                          {sp}
                        </option>
                      ))}
                    </select>
                  </FieldWrapper>

                  {pet.breedOrSpecies === 'Other' ? (
                    <FieldWrapper
                      label="Specify Bird Species"
                      htmlFor="booking-bird-custom"
                      required
                      error={errors['pet.birdSpeciesCustom']}
                    >
                      <input
                        id="booking-bird-custom"
                        type="text"
                        value={pet.birdSpeciesCustom}
                        onChange={(e) => onUpdatePet({ birdSpeciesCustom: e.target.value })}
                        placeholder="e.g. Sun Conure, Eclectus, Finch"
                        className={inputBaseClass}
                      />
                    </FieldWrapper>
                  ) : null}
                </>
              ) : null}

              {(pet.animalType === 'turtle' || pet.animalType === 'tortoise') ? (
                <FieldWrapper
                  label="Species (if known)"
                  htmlFor="booking-turtle-species"
                  hint="Leave blank if unsure"
                >
                  <input
                    id="booking-turtle-species"
                    type="text"
                    value={pet.breedOrSpecies}
                    onChange={(e) => onUpdatePet({ breedOrSpecies: e.target.value })}
                    placeholder={
                      pet.animalType === 'tortoise'
                        ? 'e.g. Indian Star Tortoise, Sulcata'
                        : 'e.g. Red-Eared Slider, Indian Roofed Turtle'
                    }
                    className={inputBaseClass}
                  />
                </FieldWrapper>
              ) : null}

              {pet.animalType === 'reptile' ? (
                <FieldWrapper
                  label="Reptile Species"
                  htmlFor="booking-reptile-species"
                  required
                  error={errors['pet.breedOrSpecies']}
                >
                  <input
                    id="booking-reptile-species"
                    type="text"
                    value={pet.breedOrSpecies}
                    onChange={(e) => onUpdatePet({ breedOrSpecies: e.target.value })}
                    placeholder="e.g. Iguana, Leopard Gecko, Bearded Dragon"
                    className={inputBaseClass}
                  />
                </FieldWrapper>
              ) : null}

              {pet.animalType === 'other' ? (
                <FieldWrapper
                  label="Specify Animal & Species"
                  htmlFor="booking-other-species"
                  required
                  error={errors['pet.otherAnimalSpec']}
                >
                  <input
                    id="booking-other-species"
                    type="text"
                    value={pet.otherAnimalSpec}
                    onChange={(e) => onUpdatePet({ otherAnimalSpec: e.target.value })}
                    placeholder="e.g. Syrian Hamster, Guinea Pig, Hedgehog"
                    className={inputBaseClass}
                  />
                </FieldWrapper>
              ) : null}

              {/* Age & Gender / Number of birds */}
              <div className="grid gap-4 sm:grid-cols-2">
                <FieldWrapper
                  label={
                    pet.animalType === 'bird' ||
                    pet.animalType === 'turtle' ||
                    pet.animalType === 'tortoise' ||
                    pet.animalType === 'reptile'
                      ? 'Approximate Age'
                      : 'Age'
                  }
                  htmlFor="booking-pet-age"
                  hint="Not blocking if unknown"
                >
                  <input
                    id="booking-pet-age"
                    type="text"
                    value={pet.age}
                    onChange={(e) => onUpdatePet({ age: e.target.value })}
                    placeholder="e.g. 2 years, 4 months, Unknown"
                    className={inputBaseClass}
                  />
                </FieldWrapper>

                {pet.animalType !== 'turtle' &&
                pet.animalType !== 'tortoise' &&
                pet.animalType !== 'reptile' ? (
                  <FieldWrapper
                    label="Gender"
                    hint="Optional / Unknown fine"
                  >
                    <ChoicePills
                      ariaLabel="Pet gender"
                      options={['Male', 'Female', 'Unknown'] as const}
                      value={pet.gender}
                      onChange={(gender) => onUpdatePet({ gender })}
                      columns="3"
                    />
                  </FieldWrapper>
                ) : null}

                {pet.animalType === 'bird' ? (
                  <FieldWrapper
                    label="Number of birds visiting"
                    htmlFor="booking-bird-count"
                    hint="If bringing more than one"
                  >
                    <input
                      id="booking-bird-count"
                      type="number"
                      min={1}
                      max={50}
                      value={pet.numberOfBirds}
                      onChange={(e) => onUpdatePet({ numberOfBirds: e.target.value })}
                      placeholder="1"
                      className={inputBaseClass}
                    />
                  </FieldWrapper>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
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
          <span>Next: Service Questions</span>
          <Icon name="ArrowRight" size={17} strokeWidth={2.6} />
        </button>
      </div>
    </div>
  );
}
