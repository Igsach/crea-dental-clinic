import { Dentist } from '../types/clinic';

export const DENTISTS: Dentist[] = [
  {
    slug: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    credentials: 'BDS (Hons), MSc Restorative & Aesthetic Dentistry',
    role: 'Clinical Director & Lead Cosmetic Dentist',
    specialty: 'Cosmetic & Restorative Dentistry',
    experience: '14 Years Clinical Experience',
    image: '/images/dentist-elena.jpg',
    shortBio:
      'Specializes in minimally invasive smile design, ceramic veneers, teeth whitening, and biomimetic restorative care tailored to facial harmony.',
    fullBio:
      'Dr. Elena Vance founded Crea Dental with a clear conviction: exceptional cosmetic dentistry should preserve natural tooth biology while respecting each patient’s individuality. After graduating with honours, she completed postgraduate training in restorative and adhesive dentistry in London and Zurich. She leads complex smile makeover planning, conservative ceramic restorations, and preventive care protocols.',
    philosophy:
      '“The finest dental work is quiet—it respects natural enamel, functions effortlessly, and never looks artificial.”',
    education: [
      'BDS (Honours) — King’s College London',
      'MSc in Restorative & Aesthetic Dentistry — University of Manchester',
      'Postgraduate Certificate in Biomimetic Adhesive Dentistry, Zurich',
    ],
    languages: ['English', 'French'],
    treatmentSlugs: [
      'smile-makeover',
      'teeth-whitening',
      'dental-crowns',
      'preventive-dental-care',
    ],
    availability: 'Mon, Tue, Thu, Fri',
  },
  {
    slug: 'dr-marcus-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'BDS, MClinDent (Prosthodontics), MRD RCSEd',
    role: 'Principal Prosthodontist & Implant Surgeon',
    specialty: 'Dental Implants, Crowns & Bridges',
    experience: '16 Years Clinical Experience',
    image: '/images/dentist-marcus.jpg',
    shortBio:
      'Focuses on digitally guided dental implants, full-arch rehabilitation, ceramic crowns, bridges, and atraumatic surgical extractions.',
    fullBio:
      'Dr. Marcus Chen brings over sixteen years of specialist experience in fixed prosthodontics and guided implant surgery. Working closely with 3D CBCT diagnostics and digital laboratory technicians, he restores missing or structurally compromised teeth with durable, biomechanically balanced ceramics. Patients frequently commend his calm, methodical explanations during complex consultations.',
    philosophy:
      '“Predictable restorative dentistry begins long before the first appointment—with 3D digital planning and unhurried listening.”',
    education: [
      'BDS — University of Sheffield',
      'MClinDent in Fixed & Removable Prosthodontics — UCL Eastman Dental Institute',
      'Membership in Restorative Dentistry — Royal College of Surgeons of Edinburgh',
    ],
    languages: ['English', 'Mandarin'],
    treatmentSlugs: [
      'dental-implants',
      'dental-crowns',
      'dental-bridges',
      'tooth-extraction',
    ],
    availability: 'Mon, Wed, Thu, Sat',
  },
  {
    slug: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    credentials: 'BDS, MSc Orthodontics, MOrth RCSEng',
    role: 'Specialist Orthodontist',
    specialty: 'Clear Aligners & Contemporary Braces',
    experience: '11 Years Clinical Experience',
    image: '/images/dentist-priya.jpg',
    shortBio:
      'Dedicated to adult and teen orthodontics using custom clear aligners, ceramic braces, and digital bite-harmony diagnostics.',
    fullBio:
      'Dr. Priya Nair is a registered specialist orthodontist focusing on discreet alignment solutions for adults and adolescents. By combining 3D intraoral scanning with careful facial and periodontal assessment, she designs aligner and fixed-bracket plans that balance aesthetic alignment with long-term bite stability and gum health.',
    philosophy:
      '“Alignment is never just about straight front teeth—it is about creating a comfortable, balanced bite that ages gracefully.”',
    education: [
      'BDS — Barts and The London School of Medicine and Dentistry',
      'MSc in Orthodontics — Queen Mary University of London',
      'Membership in Orthodontics — Royal College of Surgeons of England',
    ],
    languages: ['English', 'Hindi', 'Malayalam'],
    treatmentSlugs: [
      'clear-aligners',
      'dental-braces',
      'smile-makeover',
    ],
    availability: 'Tue, Wed, Fri, Sat',
  },
  {
    slug: 'dr-julian-mercer',
    name: 'Dr. Julian Mercer',
    credentials: 'BDS, MSc Endodontics, Dip Paed Dent',
    role: 'Senior Endodontist, Periodontal & Paediatric Clinician',
    specialty: 'Microscope Root Canal, Gum Care & Paediatric Dentistry',
    experience: '12 Years Clinical Experience',
    image: '/images/dentist-julian.jpg',
    shortBio:
      'Renowned for gentle microscope-assisted root canal therapy, non-surgical gum care, and reassuring dental visits for children.',
    fullBio:
      'Dr. Julian Mercer combines advanced microscope-guided endodontics with a calm, reassuring chairside manner suited to anxious adults and young patients alike. He oversees Crea Dental’s tooth-saving root canal procedures, periodontal maintenance programs, and gentle paediatric preventive clinics.',
    philosophy:
      '“Patience and gentle anaesthesia transform even the most dreaded dental procedures into calm, predictable experiences.”',
    education: [
      'BDS — University of Bristol',
      'MSc in Endodontology — King’s College London',
      'Postgraduate Diploma in Paediatric & Preventive Dentistry',
    ],
    languages: ['English', 'German'],
    treatmentSlugs: [
      'root-canal-treatment',
      'paediatric-dentistry',
      'gum-treatment',
      'preventive-dental-care',
    ],
    availability: 'Mon, Tue, Wed, Fri',
  },
];

export function getDentistBySlug(slug: string): Dentist | undefined {
  return DENTISTS.find((d) => d.slug === slug);
}
