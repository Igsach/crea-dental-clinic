export type TreatmentCategory =
  | 'Cosmetic'
  | 'Restorative'
  | 'Orthodontics'
  | 'General & Preventive'
  | 'Paediatric'
  | 'Periodontal';

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface Treatment {
  slug: string;
  name: string;
  shortTitle: string;
  category: TreatmentCategory;
  duration: string;
  visits: string;
  tagline: string;
  overview: string;
  reasonsForConsultation: string[];
  procedureOverview: {
    step: string;
    title: string;
    description: string;
  }[];
  consultationProcess: string[];
  leadDentistSlug: string;
  faqs: TreatmentFAQ[];
  featured?: boolean;
}

export interface Dentist {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  shortBio: string;
  fullBio: string;
  philosophy: string;
  education: string[];
  languages: string[];
  treatmentSlugs: string[];
  availability: string;
}

export interface GalleryCase {
  id: string;
  title: string;
  category: 'Cosmetic' | 'Orthodontics' | 'Restorative';
  treatmentLabel: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  isIllustrative: true;
  disclaimer: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  category: TreatmentCategory | 'General Experience';
  quote: string;
  visitContext: string;
  rating: number;
}

export interface ClinicFAQ {
  id: string;
  category: 'Appointments' | 'First Visit' | 'Treatments' | 'Comfort & Safety' | 'Fees & Insurance';
  question: string;
  answer: string;
}
