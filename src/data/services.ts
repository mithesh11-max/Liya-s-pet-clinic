import type { IconName } from '../components/ui/Icon';
import type { PageKey } from './routes';

export type ServiceSceneName =
  | 'consultation'
  | 'avian'
  | 'grooming'
  | 'vaccination'
  | 'diagnostics'
  | 'pharmacy'
  | 'boarding';

export interface ServiceCard {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  href: string;
  scene: ServiceSceneName;
  icon: IconName;
  tag: string;
  cta: string;
}

export const services: ServiceCard[] = [
  {
    id: 'consultation',
    number: '01',
    title: 'Veterinary Consultation',
    summary: 'Thoughtful checkups, clear answers and a care plan made for your pet.',
    description:
      'A gentle nose-to-tail examination with time to talk through what you have noticed at home. We explain what we find and what happens next.',
    href: '/services/dog-cat-veterinary-care#consultation',
    scene: 'consultation',
    icon: 'Stethoscope',
    tag: 'Dogs & cats',
    cta: 'Explore consultations',
  },
  {
    id: 'avian-exotic',
    number: '02',
    title: 'Avian & Exotic Pet Care',
    summary: 'Specialized attention for birds, rabbits, tortoises, turtles and reptiles.',
    description:
      'Species-aware care for the companions that need a little extra understanding — from a cockatiel health check to tortoise shell care.',
    href: '/services/avian-exotic-pet-care',
    scene: 'avian',
    icon: 'Feather',
    tag: 'Birds & exotics',
    cta: 'Meet our avian care',
  },
  {
    id: 'grooming',
    number: '03',
    title: 'Grooming',
    summary: 'Gentle baths, trims and tidy-ups that leave tails wagging.',
    description:
      'A calm grooming experience with coat care, ear cleaning and nail trimming, tailored to your pet’s comfort and coat type.',
    href: '/services/pet-grooming#grooming',
    scene: 'grooming',
    icon: 'Scissors',
    tag: 'Dogs & cats',
    cta: 'See grooming care',
  },
  {
    id: 'vaccination',
    number: '04',
    title: 'Vaccination & Preventive Care',
    summary: 'Vaccines, deworming and preventive plans from puppyhood onwards.',
    description:
      'Personalised vaccination schedules, deworming and practical prevention advice to keep little immune systems growing strong.',
    href: '/services/pet-vaccination',
    scene: 'vaccination',
    icon: 'Syringe',
    tag: 'Prevention',
    cta: 'Plan vaccinations',
  },
  {
    id: 'diagnostics',
    number: '05',
    title: 'Diagnostics & Surgery',
    summary: 'X-rays, lab work, surgery and sterilization with careful monitoring.',
    description:
      'When a physical exam is not enough, we use diagnostic tools and careful surgical protocols to get clearer answers and safer care.',
    href: '/services/pet-diagnostics-surgery',
    scene: 'diagnostics',
    icon: 'ScanLine',
    tag: 'Advanced care',
    cta: 'Explore diagnostics',
  },
  {
    id: 'pharmacy',
    number: '06',
    title: 'Pharmacy & Pet Store',
    summary: 'Prescription medicines, parasite control and everyday essentials in one place.',
    description:
      'An in-house pharmacy and pet store with guidance on dosage, storage and the everyday products that support your pet’s health.',
    href: '/services/pet-pharmacy',
    scene: 'pharmacy',
    icon: 'Pill',
    tag: 'In-house',
    cta: 'Visit the pharmacy',
  },
  {
    id: 'boarding',
    number: '07',
    title: 'Grooming & Boarding',
    summary: 'A cosy, supervised stay with grooming add-ons for your little companion.',
    description:
      'A calm space for short stays, with feeding routines and grooming add-ons. Call ahead to check availability and requirements.',
    href: '/services/pet-grooming#boarding',
    scene: 'boarding',
    icon: 'MoonStar',
    tag: 'Stay & pamper',
    cta: 'Ask about boarding',
  },
];

export interface ServiceHighlight {
  icon: IconName;
  title: string;
  text: string;
}

export interface ServiceSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  pageKey: PageKey;
  slug: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  intro: string[];
  highlights: ServiceHighlight[];
  sections: ServiceSection[];
  process: ProcessStep[];
  faqs: FAQItem[];
  related: string[];
  whatsappMessage: string;
  ctaTitle: string;
  ctaText: string;
  scene: ServiceSceneName;
}

export const servicePages: Record<string, ServicePageContent> = {
  'avian-exotic-pet-care': {
    pageKey: 'avianExotic',
    slug: '/services/avian-exotic-pet-care',
    eyebrow: 'Birds, rabbits, tortoises & reptiles',
    title: 'Specialized care for the ones who fly, hop and hide.',
    highlight: 'Avian & exotic pet care in Kothanur, Bengaluru',
    description:
      'From a cockatiel’s quiet egg-binding worry to a tortoise’s shell check, our clinic offers gentle, species-aware care for the companions that need a little extra understanding.',
    intro: [
      "Liya's Animal & Bird Clinic is a bird and exotic pet clinic in Kothanur, Bengaluru, just off Hennur–Bagalur Main Road at Gubbi Cross. Dr. Abhishek Gupta and the team care for parrots, cockatiels, conures, macaws, budgies, rabbits, tortoises, turtles and small reptiles alongside routine dog and cat patients.",
      'Birds and exotic pets often hide illness until they are quite unwell. A calm, thorough examination and an understanding of their environment, diet and daily habits can make a real difference. We take the time to listen, handle gently and explain the plan in plain language.',
    ],
    highlights: [
      {
        icon: 'Bird',
        title: 'Bird & parrot care',
        text: 'Consultations for parrots, cockatiels, conures, macaws, budgies and other pet birds.',
      },
      {
        icon: 'Egg',
        title: 'Egg-binding support',
        text: 'Prompt assessment when a hen is straining, fluffed up or spending time at the cage floor.',
      },
      {
        icon: 'Feather',
        title: 'Beak, wing & nail care',
        text: 'Routine beak and nail checks, wing guidance and gentle handling for nervous birds.',
      },
      {
        icon: 'Turtle',
        title: 'Rabbits, tortoises & reptiles',
        text: 'Species-aware advice on health, husbandry, diet, shell care and preventive checks.',
      },
    ],
    sections: [
      {
        id: 'birds',
        title: 'Bird & parrot care in Bengaluru',
        paragraphs: [
          'Whether your bird is a first-time companion or a long-loved family member, a health check gives you a clearer picture of their wellbeing. We look at body condition, feathers, eyes, nares, beak, nails, feet and droppings, and talk through diet, cage setup, sleep and behaviour.',
          'We welcome parrots, cockatiels, conures, macaws, budgies, lovebirds and other pet birds. If your bird is unwell, please call or WhatsApp ahead so the team can guide you on safe transport and whether to bring the cage, a dropping sample or a favourite perch.',
        ],
        bullets: [
          'Routine avian health checkups and weight checks',
          'Feather, beak, nail and foot assessments',
          'Diet, enrichment and husbandry guidance',
          'Egg-binding and reproductive concerns',
          'Pre-purchase or new-bird checkups',
        ],
      },
      {
        id: 'parrots',
        title: 'Parrot consultations',
        paragraphs: [
          'Parrots are observant, sensitive and very good at masking discomfort. Small changes in appetite, vocalisation, droppings or balance can be meaningful. A consultation starts with your observations at home and a gentle physical examination.',
          'Where needed, we may recommend further diagnostics such as X-rays or laboratory tests. Our aim is to explain the reason for each step, what it can tell us and what the next decision point looks like.',
        ],
      },
      {
        id: 'cockatiels',
        title: 'Cockatiel care, including egg-binding concerns',
        paragraphs: [
          'Cockatiels are among the birds we see often. From general health checks and nail care to concerns around egg laying, we handle them calmly and with species-aware attention.',
          'A hen who is straining, sitting low in the cage, breathing heavily, looking fluffed or weak may be experiencing egg binding. This can become serious quickly, so please call ahead and seek veterinary attention promptly rather than waiting.',
        ],
      },
      {
        id: 'bird-health-checkups',
        title: 'What happens at a bird health checkup',
        paragraphs: [
          'We begin with a short history: age, diet, housing, sleep, recent changes and any symptoms you have noticed. The examination is gentle and efficient, with quiet handling and breaks when needed.',
          'If your bird is well, the visit is a chance to catch small issues early and fine-tune nutrition and husbandry. If something is wrong, we discuss the findings and the options for further testing or treatment.',
        ],
        bullets: [
          'Weight and body condition',
          'Feather and skin condition',
          'Beak, nails and feet',
          'Eyes, ears, nares and oral cavity',
          'Droppings and hydration',
          'Diet, cage and enrichment review',
        ],
      },
      {
        id: 'dna-sexing',
        title: 'Avian DNA sexing',
        paragraphs: [
          'If you would like to know your bird’s sex for pairing, records or general curiosity, ask the team about avian DNA sexing. Please message ahead to confirm sample collection, current availability and the process so your visit can be planned smoothly.',
        ],
      },
      {
        id: 'egg-binding',
        title: 'Egg-binding treatment for birds',
        paragraphs: [
          'Egg binding is a reproductive emergency that can affect hens of many species. Signs can include straining, a swollen abdomen, sitting at the bottom of the cage, fluffed feathers, weakness, poor appetite or laboured breathing.',
          'Do not delay veterinary advice. Call the clinic on the way so the team can prepare, keep your bird warm and quiet, and avoid handling her more than necessary. Treatment depends on the individual bird and may include supportive care, imaging or other veterinary procedures.',
        ],
        note: 'If your bird is in distress, call +91 86609 87779 immediately. The clinic is not a 24-hour emergency hospital; for after-hours emergencies, contact the nearest 24-hour veterinary facility.',
      },
      {
        id: 'rabbits',
        title: 'Rabbit care',
        paragraphs: [
          'Rabbits need gentle handling and a careful look at teeth, eyes, ears, coat, nails and body condition. We also talk through hay, pellets, greens, water and litter habits, because diet and environment are closely linked to rabbit health.',
          'If your rabbit is eating less, hiding, grinding their teeth or has changes in droppings, please call promptly. Small changes can escalate quickly in prey species.',
        ],
      },
      {
        id: 'tortoises',
        title: 'Tortoise & turtle care',
        paragraphs: [
          'We see tortoises and turtles for general health checks, shell assessments, beak and nail care, and husbandry guidance. Shell problems, soft spots, injuries, swelling or changes in appetite deserve a prompt examination.',
          'Bring photos of your enclosure and details of lighting, heating, diet and soaking routine. That context helps us give practical advice that fits your setup at home.',
        ],
      },
      {
        id: 'exotic-pets',
        title: 'Other exotic companions',
        paragraphs: [
          'We also welcome small reptiles and other exotic companions for health checks and husbandry conversations. Please call ahead with the species, age, enclosure details and the concern you have noticed so we can confirm whether we can help or point you in the right direction.',
        ],
      },
    ],
    process: [
      {
        title: 'Tell us who is visiting',
        text: 'Message or call with the species, age, enclosure setup and what you have noticed. For birds, mention if there is egg-binding concern or breathing difficulty.',
      },
      {
        title: 'Plan a calm visit',
        text: 'Bring your pet in a secure carrier or travel container. For birds, a covered carrier and a recent dropping photo can be helpful. We will guide you on what to bring.',
      },
      {
        title: 'Gentle examination',
        text: 'We take a history, examine your companion carefully and discuss whether any tests or treatments are needed.',
      },
      {
        title: 'A clear next step',
        text: 'You leave with an explanation, a written plan where appropriate and a follow-up recommendation. Call or WhatsApp if something changes at home.',
      },
    ],
    faqs: [
      {
        question: 'Does Liya’s Clinic treat parrots and cockatiels?',
        answer:
          'Yes. The clinic provides avian care for parrots, cockatiels, conures, macaws, budgies and other pet birds, including health checkups, beak and nail checks, egg-binding concerns and general illness assessments.',
      },
      {
        question: 'Is egg binding an emergency?',
        answer:
          'It can be. A hen who is straining, sitting low, fluffed, weak or breathing heavily should be assessed promptly. Call the clinic on the way and keep your bird warm, quiet and minimally handled. The clinic is not a 24-hour emergency hospital.',
      },
      {
        question: 'Does the clinic provide avian DNA sexing?',
        answer:
          'Avian DNA sexing can be discussed for your bird. Please call or WhatsApp ahead to confirm sample collection, availability and the current process before visiting.',
      },
      {
        question: 'Does the clinic treat rabbits and tortoises?',
        answer:
          'Yes. Rabbits, tortoises, turtles and small reptiles are welcome for health checks, husbandry guidance and concerns such as shell or beak problems, reduced appetite and grooming needs. Call ahead with the species and concern.',
      },
      {
        question: 'How should I bring my bird to the clinic?',
        answer:
          'Use a secure, well-ventilated carrier or travel box. Covering it lightly can reduce stress. Avoid crowding multiple birds together, and call ahead if your bird is unwell so the team can advise on safe transport.',
      },
    ],
    related: ['dog-cat-veterinary-care', 'pet-diagnostics-surgery', 'pet-pharmacy'],
    whatsappMessage:
      "Hello Liya's Animal & Bird Clinic! I'd like to book an avian or exotic pet consultation.",
    ctaTitle: 'A little extra understanding for your feathered or scaly friend.',
    ctaText:
      'Tell us the species, age and what you have noticed. We will help you plan the next step.',
    scene: 'avian',
  },
  'dog-cat-veterinary-care': {
    pageKey: 'dogCat',
    slug: '/services/dog-cat-veterinary-care',
    eyebrow: 'Dogs, puppies, cats & kittens',
    title: 'Everyday care for your favourite furry faces.',
    highlight: 'Veterinary care for dogs and cats in Kothanur',
    description:
      'From wiggly puppy checkups to gentle senior care, we are here for the everyday health needs of your dog or cat — with clear advice and a calm clinic experience.',
    intro: [
      "Liya's Animal & Bird Clinic provides veterinary care for dogs and cats in Kothanur, Bengaluru, at Gubbi Cross along Hennur–Bagalur Main Road. Whether you have a new puppy, a curious kitten or an older companion who needs a little more support, we aim to make each visit calm and clear.",
      'We look at the whole picture: what you have noticed at home, your pet’s history, their environment and their comfort during the examination. When tests or treatments are needed, we explain why and what to expect.',
    ],
    highlights: [
      {
        icon: 'Stethoscope',
        title: 'Consultations',
        text: 'Nose-to-tail examinations for new concerns, ongoing issues and second opinions.',
      },
      {
        icon: 'HeartPulse',
        title: 'Health checkups',
        text: 'Puppy, kitten, adult and senior wellness checks with practical prevention advice.',
      },
      {
        icon: 'Syringe',
        title: 'Vaccination & deworming',
        text: 'Personalised schedules and reminders for the preventive care your pet needs.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Spaying & neutering',
        text: 'Pre-operative assessment, routine surgery and aftercare guidance.',
      },
    ],
    sections: [
      {
        id: 'consultation',
        title: 'Veterinary consultations for dogs and cats',
        paragraphs: [
          'A consultation is a conversation as much as an examination. Tell us what you have noticed — appetite, water intake, toilet habits, scratching, coughing, limping, behaviour changes or anything that feels different. No detail is too small.',
          'We examine your pet gently and explain the findings. If further tests are recommended, we discuss the options and the reason behind each one. You should leave knowing what we think is happening and what to do next.',
        ],
        bullets: [
          'Skin, ear and eye concerns',
          'Digestive upsets and appetite changes',
          'Coughing, sneezing and breathing concerns',
          'Limping, stiffness and mobility checks',
          'Senior health reviews',
          'Behaviour and lifestyle conversations',
        ],
      },
      {
        id: 'health-checkups',
        title: 'Health checkups for every stage',
        paragraphs: [
          'Puppies and kittens grow quickly, and small changes are easier to address early. Adult pets benefit from an annual review, while senior pets may need more frequent checks and screening for age-related changes.',
          'A wellness visit is also a good time to review weight, dental health, parasite prevention, nutrition and enrichment. We will tailor the conversation to your pet’s age, lifestyle and home environment.',
        ],
      },
      {
        id: 'vaccination',
        title: 'Vaccination and deworming',
        paragraphs: [
          'Vaccination schedules depend on age, previous doses, lifestyle and risk. We will review your pet’s records and recommend a plan rather than a one-size-fits-all list. Deworming and parasite prevention are part of the same preventive conversation.',
          'Visit our vaccination page for current starting prices, or message us with your pet’s age and vaccination history to plan a visit.',
        ],
      },
      {
        id: 'spaying-neutering',
        title: 'Spaying and neutering',
        paragraphs: [
          'Spaying and neutering are routine procedures with important long-term health and behavioural considerations. We assess your pet before surgery, explain the procedure and provide clear aftercare instructions.',
          'If you are unsure whether the timing is right, book a consultation. We will talk through the benefits, risks and what recovery looks like at home.',
        ],
      },
      {
        id: 'surgery',
        title: 'Routine and soft-tissue surgery',
        paragraphs: [
          'When surgery is needed, careful preparation matters. We discuss pre-operative assessment, anaesthesia, pain management and home care. Our diagnostics and surgery page explains the process in more detail.',
        ],
      },
      {
        id: 'nutrition',
        title: 'Nutrition and preventive guidance',
        paragraphs: [
          'Good nutrition, healthy weight and regular preventive care are some of the most powerful things you can do for your pet. We give practical advice that fits your routine, budget and your pet’s preferences — not a generic checklist.',
        ],
      },
    ],
    process: [
      {
        title: 'Share the basics',
        text: 'Message or call with your pet’s name, age, species and the concern. Mention any existing medications or recent changes.',
      },
      {
        title: 'Book a comfortable slot',
        text: 'Choose a time that works for you. For nervous pets, tell us in advance so we can plan a quieter visit.',
      },
      {
        title: 'Examination and plan',
        text: 'We examine your pet, discuss findings and agree on the next steps — whether that is monitoring, tests, treatment or a follow-up.',
      },
      {
        title: 'Home care support',
        text: 'You leave with clear instructions. If something changes after the visit, call or WhatsApp the clinic.',
      },
    ],
    faqs: [
      {
        question: 'Can I bring my dog for vaccination?',
        answer:
          'Yes. Puppy, adult and annual booster vaccinations are available. Please bring any previous vaccination records and call or WhatsApp ahead so the team can confirm the right visit.',
      },
      {
        question: 'Do you provide health checkups for senior pets?',
        answer:
          'Yes. Senior dogs and cats can be seen for wellness reviews, weight and mobility checks, dental concerns and age-related changes. The vet will recommend any further tests based on the examination.',
      },
      {
        question: 'Is spaying or neutering available?',
        answer:
          'Yes. Spaying and neutering are offered after a pre-operative assessment. The team will explain preparation, aftercare and any current requirements before booking.',
      },
      {
        question: 'What should I bring to my first visit?',
        answer:
          'Bring any vaccination or medical records, a list of current medicines and a photo or short video of any behaviour or symptom you are concerned about. A secure carrier or leash is important for safety.',
      },
      {
        question: 'Do you treat both dogs and cats?',
        answer:
          'Yes. Liya’s Animal & Bird Clinic provides veterinary care for dogs, puppies, cats and kittens, alongside birds and exotic companions.',
      },
    ],
    related: ['pet-vaccination', 'pet-diagnostics-surgery', 'pet-grooming'],
    whatsappMessage:
      "Hello Liya's Animal & Bird Clinic! I'd like to book a dog or cat consultation.",
    ctaTitle: 'From first wags to golden years.',
    ctaText:
      'Tell us a little about your dog or cat and we will help you find the right appointment.',
    scene: 'consultation',
  },
  'pet-grooming': {
    pageKey: 'grooming',
    slug: '/services/pet-grooming',
    eyebrow: 'Grooming, nail care & boarding',
    title: 'Fresh coats, tidy paws and a little pampering.',
    highlight: 'Pet grooming & boarding in Kothanur',
    description:
      'A calm grooming experience for dogs and cats, with ear cleaning, nail trimming and boarding add-ons. Gentle handling, tidy results and a little extra care.',
    intro: [
      "A grooming visit should feel reassuring, not stressful. At Liya's Animal & Bird Clinic in Kothanur, Bengaluru, we keep grooming sessions calm and tailored to your pet’s coat, skin and comfort.",
      'Grooming is also a chance to notice small things — ear odour, skin flakes, overgrown nails, mats or tenderness — and flag them early. If your pet has a skin condition or is very nervous, tell us before the visit so we can plan accordingly.',
    ],
    highlights: [
      {
        icon: 'Scissors',
        title: 'Gentle grooming',
        text: 'Bathing, brushing and coat tidy-ups for dogs and cats, with comfort-first handling.',
      },
      {
        icon: 'Ear',
        title: 'Ear cleaning',
        text: 'Gentle external ear cleaning from ₹400, with a check for anything that needs attention.',
      },
      {
        icon: 'PawPrint',
        title: 'Nail trimming',
        text: 'Nail trimming from ₹240, with care for sensitive paws and senior pets.',
      },
      {
        icon: 'BedDouble',
        title: 'Boarding',
        text: 'A cosy supervised stay with feeding routines. Call ahead to check availability.',
      },
    ],
    sections: [
      {
        id: 'grooming',
        title: 'Gentle pet grooming in Kothanur',
        paragraphs: [
          'We groom dogs and cats with a calm, patient approach. The session can include bathing, brushing, coat tidy-ups and the finishing touches that keep your pet comfortable between visits.',
          'Coat type, skin sensitivity and temperament all shape the session. If your pet is matted, elderly or anxious, we will discuss the kindest approach rather than rushing through a full groom.',
        ],
        bullets: [
          'Bathing and coat care',
          'Brushing and de-shedding support',
          'Coat tidy-ups and trims',
          'Ear cleaning and nail trimming',
          'Grooming for nervous or senior pets, planned carefully',
        ],
      },
      {
        id: 'ear-cleaning',
        title: 'Ear cleaning from ₹400',
        paragraphs: [
          'Regular external ear cleaning can help keep ears comfortable. We also check for redness, discharge, odour or tenderness. If we see signs of infection or a deeper problem, we will recommend a veterinary consultation rather than simply cleaning over it.',
        ],
      },
      {
        id: 'nail-trimming',
        title: 'Nail trimming from ₹240',
        paragraphs: [
          'Overgrown nails can affect posture and comfort. We trim carefully, especially for senior pets and pets with dark nails where the quick is harder to see. If your pet is very wriggly, we will take our time and use gentle restraint.',
        ],
      },
      {
        id: 'boarding',
        title: 'Boarding at the clinic',
        paragraphs: [
          'For short stays, we offer a cosy, supervised space with feeding routines and a calm environment. Grooming can be added to a stay so your pet goes home fresh and tidy.',
          'Boarding availability is limited. Please call or WhatsApp ahead to check dates, requirements and what to bring. We may ask about vaccination, parasite prevention, food and any medical needs before confirming a stay.',
        ],
        bullets: [
          'Short supervised stays',
          'Bring your pet’s usual food and feeding instructions',
          'Medication and special needs discussed in advance',
          'Grooming add-ons available',
        ],
      },
      {
        id: 'what-to-expect',
        title: 'What to expect at a grooming visit',
        paragraphs: [
          'We start with a quick conversation and a look at your pet’s coat, skin, ears, nails and comfort. Then we plan the session around what is safe and kind for your pet.',
          'You will get a clear explanation of what was done and any at-home care that would help. If we notice something that needs veterinary attention, we will let you know.',
        ],
      },
    ],
    process: [
      {
        title: 'Message us',
        text: 'Tell us your pet’s species, breed, coat type and the grooming or boarding service you need.',
      },
      {
        title: 'Choose a slot',
        text: 'We will confirm availability and let you know how long to allow. Nervous pets may need a quieter time.',
      },
      {
        title: 'Comfort-first session',
        text: 'Your pet is handled gently, with breaks if needed. We check ears, nails and skin as we go.',
      },
      {
        title: 'Home-care notes',
        text: 'We explain what was done and any small things to watch at home.',
      },
    ],
    faqs: [
      {
        question: 'Does the clinic provide pet grooming?',
        answer:
          'Yes. Grooming, ear cleaning and nail trimming are available for dogs and cats. Please call or WhatsApp ahead to check availability and the right slot for your pet’s coat and temperament.',
      },
      {
        question: 'How much is ear cleaning and nail trimming?',
        answer:
          'Ear cleaning starts from ₹400 and nail trimming from ₹240. Prices are indicative and may vary depending on your pet’s requirements. Please contact the clinic to confirm current pricing.',
      },
      {
        question: 'Is boarding available?',
        answer:
          'Short boarding stays can be arranged subject to availability. Please call ahead to discuss dates, vaccination and parasite-prevention requirements, food and any medical needs.',
      },
      {
        question: 'My pet is nervous about grooming. Can you help?',
        answer:
          'Tell us in advance. We plan nervous or senior pets carefully, with gentle handling and breaks. If a full groom would be too stressful, we will discuss a simpler, kinder option.',
      },
    ],
    related: ['pet-vaccination', 'dog-cat-veterinary-care', 'pet-pharmacy'],
    whatsappMessage:
      "Hello Liya's Animal & Bird Clinic! I'd like to ask about grooming or boarding for my pet.",
    ctaTitle: 'A little pampering, a lot of care.',
    ctaText:
      'Tell us your pet’s coat type and the service you need. We will help you plan a calm visit.',
    scene: 'grooming',
  },
  'pet-vaccination': {
    pageKey: 'vaccination',
    slug: '/services/pet-vaccination',
    eyebrow: 'Vaccination, boosters & deworming',
    title: 'A little pinch today, a lot of play tomorrow.',
    highlight: 'Pet vaccination & deworming in Kothanur',
    description:
      'Puppy and kitten vaccinations, annual boosters and deworming, planned around your pet’s age, history and lifestyle. Prevention made simple and clear.',
    intro: [
      "Vaccination is one of the simplest ways to protect your pet’s health. At Liya's Animal & Bird Clinic in Kothanur, Bengaluru, we review your pet’s age, previous doses and lifestyle before recommending a schedule.",
      'We also use the visit to check weight, growth, nutrition and parasite prevention. If your pet is due for a booster, bring their vaccination card so we can keep the record accurate.',
    ],
    highlights: [
      {
        icon: 'Dog',
        title: 'Puppy vaccination',
        text: 'Combined vaccines from ₹750, with a schedule tailored to your puppy’s age.',
      },
      {
        icon: 'Cat',
        title: 'Kitten vaccination',
        text: 'Kitten vaccinations and wellness checks, with practical first-year guidance.',
      },
      {
        icon: 'CalendarCheck',
        title: 'Annual boosters',
        text: 'Booster vaccinations from ₹1,600 to keep protection up to date.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Deworming',
        text: 'Deworming doses from ₹240, planned around age and lifestyle.',
      },
    ],
    sections: [
      {
        id: 'dog-vaccination',
        title: 'Dog and puppy vaccination',
        paragraphs: [
          'Puppies need a series of vaccinations rather than a single shot. The exact schedule depends on age at first visit, previous doses and lifestyle. We will review the records, examine your puppy and explain what is due now and what comes next.',
          'Core vaccines, rabies and lifestyle vaccines may be discussed. Puppies should be well enough for vaccination on the day, so a quick health check is part of the visit.',
        ],
      },
      {
        id: 'cat-vaccination',
        title: 'Cat and kitten vaccination',
        paragraphs: [
          'Kitten vaccinations are planned around age and previous doses, with booster visits to complete the initial course. Adult cats need regular boosters based on risk and lifestyle.',
          'If your cat is anxious in a carrier, call ahead. We can suggest ways to make the visit calmer and plan a quieter slot where possible.',
        ],
      },
      {
        id: 'booster',
        title: 'Annual booster vaccination',
        paragraphs: [
          'Boosters help maintain protection over time. Bring your vaccination record so we can confirm what is due and avoid unnecessary repeats. If the record is incomplete, we will discuss a sensible plan.',
          'Annual booster vaccination starts from ₹1,600. The final price depends on the vaccine and your pet’s requirements; please contact the clinic to confirm current pricing.',
        ],
      },
      {
        id: 'deworming',
        title: 'Deworming and parasite prevention',
        paragraphs: [
          'Deworming is planned around age, lifestyle and risk. Puppies and kittens often need a different schedule from adult pets. We can also discuss flea and tick prevention and what is safe for your pet’s age.',
          'Deworming doses start from ₹240. Please tell us if your pet is pregnant, unwell or already on medication so we can advise appropriately.',
        ],
      },
      {
        id: 'preventive',
        title: 'Preventive care that fits your routine',
        paragraphs: [
          'Vaccination is one part of prevention. Weight, dental health, nutrition, exercise and regular checkups all matter. We keep advice practical so it is easy to follow at home.',
        ],
      },
      {
        id: 'what-to-bring',
        title: 'What to bring to a vaccination visit',
        bullets: [
          'Your pet’s vaccination card or previous records',
          'A list of current medicines or supplements',
          'Details of any recent illness or surgery',
          'A secure leash or carrier',
          'For puppies and kittens, a small towel or familiar blanket can help them settle',
        ],
      },
    ],
    process: [
      {
        title: 'Send the records',
        text: 'Message us your pet’s age and a photo of the vaccination card so we can check what is due.',
      },
      {
        title: 'Book a visit',
        text: 'We will confirm a suitable time and let you know if a health check is needed before vaccination.',
      },
      {
        title: 'Quick health check',
        text: 'The vet examines your pet, confirms the plan and administers the vaccine or deworming dose.',
      },
      {
        title: 'Update the record',
        text: 'We update the vaccination card and explain the next due date and any aftercare to watch for.',
      },
    ],
    faqs: [
      {
        question: 'Can I bring my dog for vaccination?',
        answer:
          'Yes. Puppy, adult and annual booster vaccinations are available. Please bring previous records and book ahead so the team can confirm what is due.',
      },
      {
        question: 'How much does vaccination cost?',
        answer:
          'Puppy combined vaccine starts from ₹750, annual booster vaccination from ₹1,600 and deworming from ₹240. Prices are indicative starting rates and may vary depending on your pet’s requirements. Please contact the clinic to confirm current pricing.',
      },
      {
        question: 'Does my pet need a health check before vaccination?',
        answer:
          'A quick examination is part of the visit. If your pet is unwell or has a fever, vaccination may need to be postponed. The vet will advise based on the examination.',
      },
      {
        question: 'Can kittens and puppies be vaccinated?',
        answer:
          'Yes, with a schedule based on age and previous doses. Please share your pet’s age and records when you message so the team can guide you on the right first visit.',
      },
      {
        question: 'Do you provide deworming for dogs and cats?',
        answer:
          'Yes. Deworming is available and is planned around your pet’s age, weight and lifestyle. Please mention any current medication or health concerns when booking.',
      },
    ],
    related: ['dog-cat-veterinary-care', 'pet-diagnostics-surgery', 'pet-pharmacy'],
    whatsappMessage:
      "Hello Liya's Animal & Bird Clinic! I'd like to book a vaccination or deworming visit.",
    ctaTitle: 'Keep the little things protected.',
    ctaText:
      'Send us your pet’s age and vaccination history and we will help you plan the next dose.',
    scene: 'vaccination',
  },
  'pet-diagnostics-surgery': {
    pageKey: 'diagnostics',
    slug: '/services/pet-diagnostics-surgery',
    eyebrow: 'Diagnostics, X-rays & surgery',
    title: 'Clear answers, careful hands.',
    highlight: 'Pet diagnostics, X-ray & surgery in Kothanur',
    description:
      'When a physical examination is not enough, diagnostics can help us understand what is happening. X-rays, laboratory support and careful surgical care for dogs, cats and exotic pets.',
    intro: [
      "Some concerns need a closer look. At Liya's Animal & Bird Clinic in Kothanur, Bengaluru, we use diagnostics selectively — when the result will help us make a better decision for your pet.",
      'Our approach starts with a thorough examination and a conversation about what you have noticed. We explain why a test is being recommended, what it can show and what happens next.',
    ],
    highlights: [
      {
        icon: 'Microscope',
        title: 'Diagnostics',
        text: 'Targeted testing to support a clearer diagnosis and treatment plan.',
      },
      {
        icon: 'ScanLine',
        title: 'X-rays',
        text: 'Imaging for dogs, cats, birds and exotic pets when medically indicated.',
      },
      {
        icon: 'HeartPulse',
        title: 'Veterinary surgery',
        text: 'Routine and soft-tissue procedures with pre-operative assessment.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Spaying & neutering',
        text: 'Routine sterilization with aftercare guidance for a comfortable recovery.',
      },
    ],
    sections: [
      {
        id: 'diagnostics',
        title: 'Pet diagnostics in Bengaluru',
        paragraphs: [
          'Diagnostics can include blood work, imaging or other tests depending on the concern. We use them to rule out possibilities, confirm a diagnosis or monitor a known condition.',
          'Not every visit needs a test. If the examination is clear enough, we will say so. If a test is likely to change the plan, we will explain the options and the expected timeline.',
        ],
      },
      {
        id: 'xray',
        title: 'X-ray and imaging',
        paragraphs: [
          'X-rays can help assess bones, joints, the chest, abdomen and some foreign-body concerns. Birds and exotic pets may also need imaging for certain reproductive or internal concerns.',
          'Imaging is usually planned after an examination. In some cases, sedation or anaesthesia may be needed for safe positioning; the team will discuss this with you beforehand.',
        ],
      },
      {
        id: 'surgery',
        title: 'Veterinary surgery',
        paragraphs: [
          'When surgery is recommended, we plan carefully. Pre-operative assessment, anaesthesia monitoring, pain management and a clear aftercare plan are part of the process.',
          'We will explain what the procedure involves, what to expect on the day and how to support recovery at home. If your pet has an existing health condition, tell us so it can be considered.',
        ],
      },
      {
        id: 'sterilization',
        title: 'Spaying and neutering',
        paragraphs: [
          'Spaying and neutering are routine procedures for dogs and cats. We assess your pet beforehand, discuss timing and explain recovery. For exotic species, please call ahead to discuss whether the procedure is appropriate and available.',
        ],
      },
      {
        id: 'aftercare',
        title: 'Aftercare and follow-up',
        paragraphs: [
          'Recovery care matters as much as the procedure itself. You will receive instructions on feeding, activity, medication, wound checks and when to call us. If something worries you after surgery, contact the clinic promptly.',
        ],
      },
    ],
    process: [
      {
        title: 'Start with a consultation',
        text: 'We examine your pet and discuss the concern before deciding whether diagnostics or surgery are needed.',
      },
      {
        title: 'Understand the plan',
        text: 'We explain the recommended test or procedure, preparation, risks and costs so you can make an informed decision.',
      },
      {
        title: 'Careful procedure',
        text: 'Your pet is monitored during the procedure, with pain management and comfort as priorities.',
      },
      {
        title: 'Recovery support',
        text: 'You receive clear aftercare instructions and a follow-up plan. Call or WhatsApp if anything changes.',
      },
    ],
    faqs: [
      {
        question: 'Does the clinic offer X-ray and diagnostic services?',
        answer:
          'Yes. X-rays and diagnostic support are available when medically indicated. The vet will examine your pet first and explain whether imaging or testing is appropriate.',
      },
      {
        question: 'Is surgery available at the clinic?',
        answer:
          'Routine and soft-tissue surgical procedures are offered after a pre-operative assessment. Please call or WhatsApp to discuss your pet’s specific needs and current availability.',
      },
      {
        question: 'Do you perform spaying and neutering?',
        answer:
          'Yes, for dogs and cats after assessment. Please book a consultation so the team can discuss timing, preparation and aftercare. For exotic species, call ahead to confirm availability.',
      },
      {
        question: 'Will my pet need to stay overnight?',
        answer:
          'Most routine procedures are planned as day visits, but this depends on the procedure and your pet’s condition. The team will explain what to expect before the appointment.',
      },
    ],
    related: ['dog-cat-veterinary-care', 'pet-vaccination', 'pet-pharmacy'],
    whatsappMessage:
      "Hello Liya's Animal & Bird Clinic! I'd like to ask about diagnostics or surgery for my pet.",
    ctaTitle: 'Answers when you need them most.',
    ctaText:
      'Tell us what you have noticed and we will help you plan the right next step.',
    scene: 'diagnostics',
  },
  'pet-pharmacy': {
    pageKey: 'pharmacy',
    slug: '/services/pet-pharmacy',
    eyebrow: 'Pharmacy, store & prescriptions',
    title: 'Medicines, nutrition and the little extras.',
    highlight: 'Pet pharmacy & store in Kothanur',
    description:
      'An in-house pharmacy and pet store for prescription medicines, parasite prevention, food and everyday essentials — with guidance you can actually use at home.',
    intro: [
      "Getting the right medicine should not feel confusing. At Liya's Animal & Bird Clinic in Kothanur, Bengaluru, our in-house pharmacy supports the treatment plans we recommend, with clear instructions on dosage, timing and storage.",
      'We also stock everyday pet essentials and can help you choose products that suit your pet’s age, species and health needs. If something requires a prescription or a checkup first, we will let you know.',
    ],
    highlights: [
      {
        icon: 'Pill',
        title: 'In-house pharmacy',
        text: 'Prescription medicines and parasite prevention, dispensed with clear guidance.',
      },
      {
        icon: 'ShoppingBag',
        title: 'Pet store essentials',
        text: 'Food, grooming supplies and everyday products for dogs, cats, birds and small pets.',
      },
      {
        icon: 'FileText',
        title: 'Prescription support',
        text: 'Help with refills, dosage questions and medicine storage, subject to review.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Preventive products',
        text: 'Flea, tick and deworming options matched to your pet’s age and lifestyle.',
      },
    ],
    sections: [
      {
        id: 'pharmacy',
        title: 'In-house pet pharmacy',
        paragraphs: [
          'Our pharmacy supports the medicines and preventive products recommended during your visit. We explain how to give the medicine, how often, whether it should be taken with food and what to do if a dose is missed.',
          'Some medicines require an examination or prescription before dispensing. This is to keep your pet safe and to make sure the product is appropriate for their species, age and condition.',
        ],
      },
      {
        id: 'pet-store',
        title: 'Pet store essentials',
        paragraphs: [
          'Alongside medicines, we keep everyday essentials for companion animals. If you are unsure between two products, ask us. A quick conversation can save a lot of guesswork.',
          'For birds and exotic pets, please call ahead to check species-specific stock. We can also guide you on what to look for and what to avoid.',
        ],
      },
      {
        id: 'prescriptions',
        title: 'Prescription refills',
        paragraphs: [
          'If your pet is on a long-term medicine, message us before you run out so we can check the record and confirm availability. Some refills may require a review consultation, especially if your pet’s condition or weight has changed.',
        ],
      },
      {
        id: 'guidance',
        title: 'Medicine guidance at home',
        bullets: [
          'Read the label and follow the prescribed dose',
          'Complete the course unless the vet advises otherwise',
          'Store medicines away from heat, light and children',
          'Do not share prescription medicines between pets',
          'Call the clinic if you notice a reaction or unexpected change',
        ],
      },
    ],
    process: [
      {
        title: 'Bring the prescription',
        text: 'Bring the written prescription or your pet’s clinic record so the team can check what was advised.',
      },
      {
        title: 'Confirm the details',
        text: 'We check species, weight, dose and any current medicines before dispensing.',
      },
      {
        title: 'Understand the plan',
        text: 'We explain how to give the medicine, what to watch for and when to follow up.',
      },
      {
        title: 'Refill with confidence',
        text: 'Message ahead for refills. Some medicines may need a fresh review before they can be repeated.',
      },
    ],
    faqs: [
      {
        question: 'Does the clinic have an in-house pharmacy?',
        answer:
          'Yes. The clinic has an in-house pharmacy and pet store for prescription medicines, parasite prevention and everyday essentials, with guidance on how to use them safely.',
      },
      {
        question: 'Can I refill my pet’s medicine without a visit?',
        answer:
          'Some refills can be arranged after a records check, but others may need a review consultation. Message the clinic with your pet’s name, medicine and last visit details so the team can advise.',
      },
      {
        question: 'Do you stock bird and exotic pet supplies?',
        answer:
          'Stock varies. Please call or WhatsApp ahead with the species and product you need so the team can check availability or suggest a suitable alternative.',
      },
      {
        question: 'What should I do if my pet has a reaction to a medicine?',
        answer:
          'Stop giving the medicine only if the vet has advised you to, and contact the clinic promptly. If your pet has severe breathing difficulty, collapse or another urgent sign, seek emergency veterinary care immediately.',
      },
    ],
    related: ['pet-vaccination', 'dog-cat-veterinary-care', 'avian-exotic-pet-care'],
    whatsappMessage:
      "Hello Liya's Animal & Bird Clinic! I'd like to ask about a medicine or pet store product.",
    ctaTitle: 'The right product, with the right guidance.',
    ctaText:
      'Message us with your pet’s species, age and the product you need. We will help you check availability.',
    scene: 'pharmacy',
  },
};

export const servicePageList = Object.values(servicePages);

export const allServiceFaqs: FAQItem[] = [
  {
    question: 'Do you treat birds and exotic pets?',
    answer:
      'Yes. Liya’s Animal & Bird Clinic provides avian and exotic pet care for parrots, cockatiels, conures, macaws, budgies, rabbits, tortoises, turtles and small reptiles, alongside dogs and cats.',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'The easiest way is to message us on WhatsApp at +91 86609 87779. You can also call the clinic on +91 86609 87779 or +91 81052 82402. Appointments are recommended so the team can plan for your pet.',
  },
  {
    question: 'Can I get medicines at the clinic?',
    answer:
      'Yes. There is an in-house pharmacy and pet store. Some medicines require a prescription or examination first, and stock varies, so message ahead if you need something specific.',
  },
];
