import { ClinicFAQ, Testimonial } from '../types/clinic';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    patientName: 'Charlotte M.',
    treatment: 'Clear Aligners & Preventive Care',
    category: 'Orthodontics',
    visitContext: 'Marylebone Clinic Patient',
    rating: 5,
    quote:
      'Every step with Dr. Priya Nair felt unhurried and clear. Seeing the 3D scan on screen made me feel completely involved in my aligner plan without ever feeling pressured.',
  },
  {
    id: 't2',
    patientName: 'David K.',
    treatment: 'Dental Implants & Ceramic Crown',
    category: 'Restorative',
    visitContext: 'Restorative Consultation Patient',
    rating: 5,
    quote:
      'I had delayed replacing a missing molar for years out of anxiety. Dr. Marcus Chen explained the 3D CBCT scan calmly, and the guided placement was far gentler than I imagined.',
  },
  {
    id: 't3',
    patientName: 'Amira S.',
    treatment: 'Smile Makeover & Whitening',
    category: 'Cosmetic',
    visitContext: 'Cosmetic Planning Patient',
    rating: 5,
    quote:
      'What stood out most was Dr. Elena Vance’s restraint. She focused on preserving my natural enamel with subtle whitening and tiny edge refinements instead of pushing unnecessary veneers.',
  },
  {
    id: 't4',
    patientName: 'Oliver & Maya H.',
    treatment: 'Paediatric & Family Preventive Care',
    category: 'Paediatric',
    visitContext: 'Family Patients',
    rating: 5,
    quote:
      'Our seven-year-old actually looks forward to visiting Dr. Julian Mercer. The quiet suites and warm, patient explanations transformed how our family feels about dental check-ups.',
  },
  {
    id: 't5',
    patientName: 'Nadia R.',
    treatment: 'Microscope Root Canal Treatment',
    category: 'Restorative',
    visitContext: 'Urgent Comfort Consultation',
    rating: 5,
    quote:
      'I arrived worried about severe toothache. From the calm reception lounge to gentle anaesthesia under the microscope, the relief and professionalism were extraordinary.',
  },
  {
    id: 't6',
    patientName: 'Thomas W.',
    treatment: 'Guided Biofilm Gum Care',
    category: 'Periodontal',
    visitContext: 'Routine Maintenance Patient',
    rating: 5,
    quote:
      'Warm-water hygiene is a revelation if you have sensitive gums. Spotless clinic hygiene standards and transparent advice I could immediately apply at home.',
  },
];

export const CLINIC_FAQS: ClinicFAQ[] = [
  {
    id: 'faq-1',
    category: 'First Visit',
    question: 'What happens during my initial consultation at Crea Dental?',
    answer:
      'Your initial 45-minute appointment includes a unhurried conversation about your goals and medical history, a comprehensive tooth and gum examination, radiation-free 3D optical scanning, and low-dose digital imaging if clinically indicated. You leave with clear visual explanations and a written care summary.',
  },
  {
    id: 'faq-2',
    category: 'Appointments',
    question: 'How do I book or reschedule an appointment?',
    answer:
      'You can submit a consultation request online through our Appointment Booking page, message our concierge desk directly via WhatsApp, or call us during clinic hours. We kindly ask for 48 hours notice for rescheduling.',
  },
  {
    id: 'faq-3',
    category: 'Comfort & Safety',
    question: 'I feel anxious at the dentist—how does Crea Dental help?',
    answer:
      'Our suites are acoustically insulated with calm natural finishes rather than clinical glare. We use topical numbing gels, unhurried local anaesthesia pacing, hand-signal pause agreements, and clear step-by-step explanations so you always feel in control.',
  },
  {
    id: 'faq-4',
    category: 'Comfort & Safety',
    question: 'What sterilization and hygiene standards do you follow?',
    answer:
      'Crea Dental operates a dedicated central sterilization bay using Class-B vacuum autoclaves, cycle-tracked barcoded instrument pouches, HEPA-filtered clinical suite air, and strict single-use barrier protocols between every patient.',
  },
  {
    id: 'faq-5',
    category: 'Treatments',
    question: 'Can you guarantee specific cosmetic or implant outcomes?',
    answer:
      'No responsible healthcare provider can promise guaranteed clinical outcomes, because healing, bone density, enamel characteristics, and gum biology vary for every person. We rely on 3D diagnostics, evidence-based protocols, and transparent discussions of realistic benefits and limitations.',
  },
  {
    id: 'faq-6',
    category: 'Treatments',
    question: 'Do I need a referral to see a specialist dentist?',
    answer:
      'No referral is required. You may book directly with our cosmetic, restorative, orthodontic, endodontic, or paediatric clinicians, and our team collaborates seamlessly internally if multidisciplinary care is helpful.',
  },
  {
    id: 'faq-7',
    category: 'Fees & Insurance',
    question: 'When will I receive a treatment cost breakdown?',
    answer:
      'You receive a transparent, itemized written fee estimate after your diagnostic consultation—before any treatment begins. We also provide detailed clinical receipts compatible with major private dental insurance reimbursement plans.',
  },
  {
    id: 'faq-8',
    category: 'Appointments',
    question: 'Do you accommodate urgent toothache or broken tooth enquiries?',
    answer:
      'Yes, we reserve dedicated daily buffer appointments for urgent discomfort, broken restorations, or dental trauma. Contact our reception by phone or WhatsApp early in the day for priority triage.',
  },
];
