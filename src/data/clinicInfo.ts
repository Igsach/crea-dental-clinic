export const CLINIC_INFO = {
  brandName: 'Crea Dental',
  tagline: 'Precision General, Restorative & Cosmetic Dentistry',
  phoneDisplay: '+44 (0) 20 7946 0824',
  phoneHref: 'tel:+442079460824',
  whatsappNumber: '442079460824',
  whatsappHref:
    'https://wa.me/442079460824?text=Hello%20Crea%20Dental%2C%20I%20would%20like%20to%20enquire%20about%20a%20dental%20consultation.',
  email: 'concierge@creadental.example',
  addressLine1: '48 Devonshire Place, Marylebone',
  addressLine2: 'London W1G 6JL, United Kingdom',
  hours: [
    { days: 'Monday – Friday', time: '08:30 – 19:00' },
    { days: 'Saturday', time: '09:00 – 16:00' },
    { days: 'Sunday', time: 'Closed (Emergency on-call guidance)' },
  ],
  accessibilityNote:
    'Step-free ground-floor entrance, wide acoustic corridors, and a calm sensory-friendly consultation suite.',
};

export const WHY_CHOOSE_PILLARS = [
  {
    title: 'Evidence-Led Diagnostics',
    description:
      'Every care plan begins with high-resolution 3D imaging and unhurried clinical examination so recommendations are grounded in anatomy, not guesswork.',
  },
  {
    title: 'Multidisciplinary Specialists',
    description:
      'Restorative, cosmetic, orthodontic, endodontic, and paediatric clinicians collaborate under one roof for seamless continuity of care.',
  },
  {
    title: 'Calm, Comfort-First Suites',
    description:
      'Acoustic insulation, warm architectural lighting, and gentle clinical pacing designed to ease dental anxiety from your very first visit.',
  },
  {
    title: 'Transparent Care Planning',
    description:
      'Written treatment options, realistic timelines, and clear fee schedules before any clinical procedure begins—never rushed or upsold.',
  },
];

export const PATIENT_JOURNEY = [
  {
    step: '01',
    title: 'Private Consultation & 3D Scan',
    description:
      'A 45-minute unhurried appointment featuring digital optical scanning, low-dose imaging where indicated, and an open conversation about your goals.',
  },
  {
    step: '02',
    title: 'Bespoke Clinical Plan',
    description:
      'Your dentist walks you through findings visually on screen, outlines conservative options, and provides a clear written summary and fee breakdown.',
  },
  {
    step: '03',
    title: 'Gentle, Precision Treatment',
    description:
      'Care is delivered in tranquil private suites using biocompatible materials, magnification, and comfort-focused local anaesthesia protocols.',
  },
  {
    step: '04',
    title: 'Long-Term Preventive Stewardship',
    description:
      'Structured hygiene maintenance and periodic reviews help protect natural tooth structure and existing restorations for years to come.',
  },
];

export const TECHNOLOGIES = [
  {
    id: 'cbct',
    badge: '3D Diagnostics',
    title: 'Low-Dose 3D CBCT Imaging',
    summary:
      'Volumetric cone-beam tomography captures sub-millimetre bone density, nerve pathways, and root anatomy for safer implant and endodontic planning.',
    benefits: [
      'Minimized radiation dose protocols',
      'Accurate 3D surgical guide planning',
      'Clear visualization during patient consultations',
    ],
    image: '/images/tech-suite.jpg',
  },
  {
    id: 'scanner',
    badge: 'Digital Impressions',
    title: 'Optical Intraoral 3D Scanning',
    summary:
      'Radiation-free optical cameras map teeth and gums in seconds—replacing messy putty trays for crowns, bridges, retainers, and clear aligners.',
    benefits: [
      'Comfortable tray-free scanning',
      'Micron-level digital fit for ceramics',
      'Instant 3D tooth movement previews',
    ],
    image: '/images/tech-suite.jpg',
  },
  {
    id: 'microscope',
    badge: 'Endodontic Precision',
    title: 'Zeiss-Class Dental Microscopy',
    summary:
      'High-magnification coaxial illumination allows our endodontist to locate intricate root canal anatomy while preserving healthy surrounding dentin.',
    benefits: [
      'Up to 25x optical magnification',
      'Conservative access preparation',
      'Enhanced diagnostic clarity for hairline cracks',
    ],
    image: '/images/facility-sterilization.jpg',
  },
  {
    id: 'sterilization',
    badge: 'Clinical Hygiene',
    title: 'Class-B Vacuum Sterilization Telemetry',
    summary:
      'Hospital-grade double-door sterilization bays with automated cycle logging and barcoded instrument traceability for every patient suite.',
    benefits: [
      'Single-use barrier protocols',
      'HEPA-filtered clinical suite airflow',
      'Transparent, verifiable cycle logs',
    ],
    image: '/images/facility-sterilization.jpg',
  },
];

export const CLINIC_FACILITIES = [
  {
    title: 'Serene Reception Lounge',
    description:
      'Designed more like a calm architectural gallery than a waiting room, offering herbal infusions, soft daylight, and punctual appointment pacing.',
    image: '/images/about-interior.jpg',
    highlights: ['Minimal wait times', 'Noise-attenuated acoustics', 'Complimentary concierge check-in'],
  },
  {
    title: 'Private Treatment Suites',
    description:
      'Four enclosed clinical rooms equipped with ergonomic memory-foam chairs, ceiling-mounted entertainment, and panoramic daylight filtering.',
    image: '/images/tech-suite.jpg',
    highlights: ['Ergonomic lounge seating', 'Medical-grade HEPA filtration', 'Dedicated companion seating'],
  },
  {
    title: 'Central Sterilization & Surgical Wing',
    description:
      'A glass-fronted clinical sterilization suite and surgical implant room operating under strict international cross-infection control standards.',
    image: '/images/facility-sterilization.jpg',
    highlights: ['Class-B vacuum autoclaves', 'Positive-pressure surgical prep', 'Digital instrument tracking'],
  },
];
