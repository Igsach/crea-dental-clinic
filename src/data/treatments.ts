import { Treatment, TreatmentCategory } from '../types/clinic';

export const TREATMENT_CATEGORIES: ('All' | TreatmentCategory)[] = [
  'All',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
  'General & Preventive',
  'Periodontal',
  'Paediatric',
];

export const TREATMENTS: Treatment[] = [
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    shortTitle: 'Dental Implants',
    category: 'Restorative',
    duration: 'Multi-stage planning',
    visits: '3–5 clinical stages',
    featured: true,
    tagline:
      'Biocompatible titanium or zirconia root replacements planned with 3D CBCT guidance to restore stability and chewing comfort.',
    overview:
      'Dental implants provide a fixed foundation for replacing one or more missing teeth without relying on adjacent healthy teeth for support. At Crea Dental, every implant case is planned digitally using low-dose 3D cone-beam imaging and optical surface scanning to assess bone volume, sinus anatomy, and bite forces before treatment begins. Individual suitability and healing timelines vary depending on bone density and overall oral health.',
    reasonsForConsultation: [
      'Replacing a single missing tooth with a natural-feeling fixed restoration',
      'Stabilizing gaps caused by multiple missing teeth without removable dentures',
      'Addressing bone resorption concerns following an earlier tooth loss',
      'Exploring fixed alternatives to loose or uncomfortable partial prosthetics',
    ],
    procedureOverview: [
      {
        step: '01',
        title: '3D CBCT & Digital Scan Assessment',
        description:
          'We capture volumetric bone imaging and digital impressions to evaluate bone height, width, and nerve proximity.',
      },
      {
        step: '02',
        title: 'Guided Implant Placement',
        description:
          'Under effective local anaesthesia (with optional calming protocols), the biocompatible fixture is gently placed using a custom 3D-printed surgical guide.',
      },
      {
        step: '03',
        title: 'Osseointegration & Healing',
        description:
          'Over several weeks to a few months, the surrounding bone integrates naturally with the implant surface while a discreet provisional may be worn.',
      },
      {
        step: '04',
        title: 'Custom Ceramic Crown Fitting',
        description:
          'Once healing is verified, a custom shade-matched ceramic crown or bridge is secured to restore balanced biting function and aesthetics.',
      },
    ],
    consultationProcess: [
      'Comprehensive medical history review, including medications and periodontal health.',
      '3D CBCT scan and intraoral optical scan to assess anatomical feasibility.',
      'Discussion of whether bone grafting or sinus elevation is indicated prior to placement.',
      'Written treatment roadmap outlining stages, healing intervals, and itemized fees.',
    ],
    leadDentistSlug: 'dr-marcus-chen',
    faqs: [
      {
        question: 'Is dental implant placement uncomfortable?',
        answer:
          'The placement stage is performed under thorough local anaesthesia so you should feel gentle pressure rather than sharp pain. Post-operative tenderness is typically manageable with standard care instructions.',
      },
      {
        question: 'How do I know if I have enough bone for an implant?',
        answer:
          'A 3D CBCT scan during your consultation measures exact bone volume. If bone volume is limited, your prosthodontist will discuss bone augmentation options or alternative restorative pathways.',
      },
      {
        question: 'How long does a dental implant last?',
        answer:
          'Longevity depends heavily on daily oral hygiene, non-smoking status, bite forces, and regular clinical maintenance reviews. While implants are designed for long-term service, individual biological responses vary.',
      },
    ],
  },
  {
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    shortTitle: 'Root Canal',
    category: 'Restorative',
    duration: '60–90 minutes',
    visits: '1–2 visits',
    featured: false,
    tagline:
      'Calm, microscope-enhanced endodontic therapy designed to relieve toothache and preserve your natural tooth structure.',
    overview:
      'When deep decay, a hairline crack, or trauma reaches the inner pulp of a tooth, root canal treatment aims to clear infection and seal the internal canal system so the natural tooth can remain functional. Using high-magnification dental microscopy and gentle rotary instrumentation, our endodontic care prioritizes patient comfort and thorough disinfection.',
    reasonsForConsultation: [
      'Lingering sensitivity to hot or cold beverages',
      'Throbbing discomfort when biting or chewing',
      'Deep dental decay or a fractured restoration near the nerve',
      'Localized gum swelling or tenderness adjacent to a tooth',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Diagnostic Imaging & Vitality Testing',
        description:
          'Targeted digital radiographs and gentle cold/percussion tests identify the affected tooth and root canal anatomy.',
      },
      {
        step: '02',
        title: 'Profound Anaesthesia & Isolation',
        description:
          'We ensure complete numbness before placing a protective dental dam to keep the tooth clean and dry throughout care.',
      },
      {
        step: '03',
        title: 'Microscope-Guided Disinfection',
        description:
          'Under high magnification, inflamed tissue is gently removed and fine canals are shaped and irrigated thoroughly.',
      },
      {
        step: '04',
        title: 'Biocompatible Sealing & Protection',
        description:
          'Canals are sealed with inert biocompatible material. Back teeth often benefit from a protective ceramic crown afterwards.',
      },
    ],
    consultationProcess: [
      'Assessment of symptoms, pain history, and diagnostic radiographs.',
      'Evaluation of how much healthy tooth structure remains to support a long-term seal.',
      'Clear comparison between saving the tooth via root canal therapy versus extraction options.',
    ],
    leadDentistSlug: 'dr-julian-mercer',
    faqs: [
      {
        question: 'Does root canal treatment hurt?',
        answer:
          'Modern anaesthesia and gentle pacing make root canal therapy comparable to receiving a standard filling. Relief of pre-existing toothache is often felt shortly after the inflamed pulp is addressed.',
      },
      {
        question: 'Will I need a crown after a root canal?',
        answer:
          'Molars and premolars bear heavy chewing forces and frequently benefit from a protective crown or onlay to reduce fracture risk. Your clinician will advise based on remaining tooth wall thickness.',
      },
    ],
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortTitle: 'Teeth Whitening',
    category: 'Cosmetic',
    duration: '14-day home or clinic protocol',
    visits: '2 short visits',
    featured: true,
    tagline:
      'Dentist-supervised enamel brightening tailored to lift intrinsic and surface staining while protecting gum comfort.',
    overview:
      'Professional teeth whitening safely lightens natural tooth enamel using regulated, pH-balanced whitening gels prescribed after a clinical oral health check. Unlike abrasive over-the-counter strips, custom-fitted digital trays and desensitizing mineral serums help minimize tooth sensitivity while targeting deep coffee, tea, wine, or age-related staining. Existing crowns, veneers, or tooth-coloured fillings do not change shade with whitening gel.',
    reasonsForConsultation: [
      'Gradual yellowing or dullness of natural tooth enamel over time',
      'Deep extrinsic staining from coffee, tea, or dietary pigments',
      'Brightening natural teeth prior to matching new veneers, crowns, or bonding',
      'Seeking a safe, regulated whitening plan with sensitivity management',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Enamel & Restoration Assessment',
        description:
          'We examine gums, cavities, and any existing visible fillings or crowns, and record your starting tooth shade.',
      },
      {
        step: '02',
        title: '3D Digital Tray Scan',
        description:
          'Optical scanning creates precise, thin custom trays that hold gel strictly against enamel and away from delicate gums.',
      },
      {
        step: '03',
        title: 'Controlled Brightening Protocol',
        description:
          'Either supervised clinic activation paired with custom home top-ups or a calibrated two-week overnight/daytime home protocol.',
      },
      {
        step: '04',
        title: 'Shade Review & Desensitizing Care',
        description:
          'A follow-up shade check ensures balanced brightness alongside remineralizing guidance to support enamel comfort.',
      },
    ],
    consultationProcess: [
      'Checking for untreated decay or gum inflammation before any whitening agent is used.',
      'Setting realistic expectations based on your natural enamel thickness and baseline shade.',
      'Reviewing visible fillings that might require shade updating once whitening stabilizes.',
    ],
    leadDentistSlug: 'dr-elena-vance',
    faqs: [
      {
        question: 'How white will my teeth get?',
        answer:
          'Every individual’s enamel responds differently depending on baseline mineral density and stain type. Our goal is a noticeably fresher, natural-looking brightness rather than an artificial opaque white.',
      },
      {
        question: 'What if I already have sensitive teeth?',
        answer:
          'We customize gel concentration and include potassium nitrate and nano-hydroxyapatite desensitizing protocols before and during treatment to keep sensitivity mild and temporary.',
      },
    ],
  },
  {
    slug: 'dental-braces',
    name: 'Dental Braces',
    shortTitle: 'Dental Braces',
    category: 'Orthodontics',
    duration: '12–24 months typical',
    visits: 'Reviews every 6–8 weeks',
    featured: false,
    tagline:
      'Precision fixed ceramic and low-profile braces engineered to resolve complex crowding, rotations, and bite discrepancies.',
    overview:
      'Contemporary dental braces remain a versatile, predictable option for comprehensive orthodontic correction—especially when significant root movement, vertical bite adjustments, or severe crowding are involved. At Crea Dental, patients may choose discreet tooth-coloured ceramic brackets or sleek low-profile metal brackets, guided by digital orthodontic planning.',
    reasonsForConsultation: [
      'Moderate to severe tooth crowding or overlapping',
      'Overbite, underbite, crossbite, or open bite alignment concerns',
      'Impacted or rotated teeth requiring controlled three-dimensional movement',
      'Adolescent or adult patients preferring fixed appliances without daily tray tracking',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Orthodontic Records & Bite Analysis',
        description:
          'Digital 3D scans, clinical photography, and radiographs map jaw symmetry, root positions, and gum support.',
      },
      {
        step: '02',
        title: 'Gentle Bracket Bonding',
        description:
          'Low-profile ceramic or metal brackets are carefully bonded to enamel with light-activated flexible archwires.',
      },
      {
        step: '03',
        title: 'Scheduled Progressive Adjustments',
        description:
          'Every 6–8 weeks, Dr. Nair gently refines archwires and elastics to guide steady, biologically respectful movement.',
      },
      {
        step: '04',
        title: 'Debonding & Long-Term Retention',
        description:
          'Once alignment goals are reached, brackets are polished away and custom retainers preserve your new alignment.',
      },
    ],
    consultationProcess: [
      'Evaluation of periodontal health and enamel integrity prior to moving teeth.',
      'Comparison between ceramic fixed braces and clear aligner therapy for your specific bite.',
      'Transparent overview of hygiene routines and long-term retainer wear.',
    ],
    leadDentistSlug: 'dr-priya-nair',
    faqs: [
      {
        question: 'Are tooth-coloured ceramic braces noticeable?',
        answer:
          'Ceramic brackets blend closely with natural tooth enamel and resist staining, making them significantly more discreet than traditional bulky appliances.',
      },
      {
        question: 'Are retainers needed after braces?',
        answer:
          'Yes. Teeth naturally shift over a lifetime, so custom fixed and/or night-time removable retainers are essential to maintain alignment stability.',
      },
    ],
  },
  {
    slug: 'clear-aligners',
    name: 'Clear Aligners',
    shortTitle: 'Clear Aligners',
    category: 'Orthodontics',
    duration: '6–18 months typical',
    visits: 'Reviews every 6–10 weeks',
    featured: true,
    tagline:
      'Removable, virtually invisible custom aligner trays planned digitally by our specialist orthodontist.',
    overview:
      'Clear aligners gently guide teeth into harmonious positions through a sequence of custom-milled, BPA-free transparent trays worn 20–22 hours daily. Designed following a 3D optical scan and specialist orthodontic assessment, clear aligners let you brush, floss, and dine comfortably without fixed brackets. Consistent daily wear is essential for planned progress.',
    reasonsForConsultation: [
      'Crowded front teeth or spacing gaps you wish to close discreetly',
      'Relapse shifting years after childhood braces',
      'Pre-restorative alignment before minimal composite bonding or veneers',
      'Adults seeking removable orthodontic care compatible with professional life',
    ],
    procedureOverview: [
      {
        step: '01',
        title: '3D Optical Scan & Digital Simulation',
        description:
          'We capture a radiation-free digital scan and review an illustrative simulation of proposed staged tooth movements.',
      },
      {
        step: '02',
        title: 'Specialist Biomechanical Staging',
        description:
          'Dr. Nair custom-prescribes subtle enamel-coloured attachments where needed to achieve controlled tooth rotations.',
      },
      {
        step: '03',
        title: 'Sequential Aligner Wear',
        description:
          'You transition through numbered trays every 7–14 days, attending brief clinic check-ins to verify fit and gum health.',
      },
      {
        step: '04',
        title: 'Refinement & Custom Retainers',
        description:
          'Fine-tuning trays complete detail alignment, followed by discreet custom retainers to safeguard results.',
      },
    ],
    consultationProcess: [
      'Confirming gums and tooth roots are healthy before initiating orthodontic forces.',
      'Discussing daily wear commitment (20–22 hours/day) and realistic timeframes.',
      'Checking whether subtle interproximal polishing or attachments are required.',
    ],
    leadDentistSlug: 'dr-priya-nair',
    faqs: [
      {
        question: 'Can clear aligners treat all bite issues?',
        answer:
          'Clear aligners address a wide spectrum of mild, moderate, and selected complex cases. During consultation, our specialist orthodontist will advise honestly if fixed braces or hybrid care would be more predictable for your bite.',
      },
      {
        question: 'Do clear aligners affect speech?',
        answer:
          'Some patients notice a very slight lisp for the first 2–3 days while the tongue adapts to the thin tray edges, which typically resolves quickly.',
      },
    ],
  },
  {
    slug: 'tooth-extraction',
    name: 'Tooth Extraction',
    shortTitle: 'Tooth Extraction',
    category: 'Restorative',
    duration: '30–60 minutes',
    visits: '1 visit + follow-up check',
    featured: false,
    tagline:
      'Gentle, atraumatic removal of compromised or impacted teeth with dedicated comfort and site-preservation planning.',
    overview:
      'While our core philosophy prioritizes saving natural teeth whenever feasible, removal is sometimes the healthiest path for severely fractured teeth, non-restorable decay, advanced periodontal loosening, or problematic wisdom teeth. Our atraumatic extraction techniques minimize trauma to surrounding bone and soft tissue, supporting smoother healing and future tooth-replacement options.',
    reasonsForConsultation: [
      'Impacted or recurrently inflamed wisdom teeth',
      'Vertical root fractures or decay extending deep below the gumline',
      'Orthodontic space requirements advised by your orthodontist',
      'Planning immediate socket preservation ahead of a future implant or bridge',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Radiographic & Anatomical Review',
        description:
          'Digital X-rays or 3D CBCT scans assess root curvature and proximity to nerves or sinus spaces.',
      },
      {
        step: '02',
        title: 'Comfort-First Anaesthesia',
        description:
          'Topical numbing gel precedes gentle local anaesthesia so the area is thoroughly desensitized.',
      },
      {
        step: '03',
        title: 'Atraumatic Micro-Surgical Removal',
        description:
          'Fine micro-instruments gently release periodontal fibres without excessive pressure on adjacent bone.',
      },
      {
        step: '04',
        title: 'Socket Care & Recovery Guidance',
        description:
          'Where indicated, biocompatible collagen or bone-preservation dressings support healing, paired with clear written aftercare.',
      },
    ],
    consultationProcess: [
      'Exploring whether restorative or endodontic salvage remains viable before recommending extraction.',
      'Reviewing medical conditions, blood thinners, and comfort preferences.',
      'Discussing space replacement options (implant, bridge, or observation) in advance.',
    ],
    leadDentistSlug: 'dr-marcus-chen',
    faqs: [
      {
        question: 'How long is recovery after a gentle tooth extraction?',
        answer:
          'Initial soft-tissue comfort typically improves steadily over 3–7 days following aftercare guidelines. Surgical wisdom tooth removals may involve mild swelling for several days.',
      },
      {
        question: 'Should I replace an extracted tooth?',
        answer:
          'Replacing non-wisdom functional teeth often helps prevent neighbouring teeth from drifting and protects bite balance. Your clinician will review timing and options tailored to your needs.',
      },
    ],
  },
  {
    slug: 'dental-crowns',
    name: 'Dental Crowns',
    shortTitle: 'Dental Crowns',
    category: 'Restorative',
    duration: '2 appointments',
    visits: '2 visits (~10 days apart)',
    featured: true,
    tagline:
      'Custom metal-free ceramic crowns crafted from 3D digital scans to reinforce weakened teeth with lifelike translucency.',
    overview:
      'A dental crown acts as a tailored protective shell over a tooth weakened by large old fillings, fractures, severe wear, or root canal treatment. Using optical 3D intraoral scanning and master-ceramist layered zirconia or lithium disilicate ceramics, our crowns replicate natural enamel lustre and comfortable bite contacts without dark metal margins.',
    reasonsForConsultation: [
      'A cracked, heavily filled, or fractured molar or premolar',
      'Protecting a tooth following root canal therapy',
      'Replacing worn, stained, or poorly fitting older crowns',
      'Restoring the visible crown portion atop a healed dental implant',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Structural & Bite Evaluation',
        description:
          'We evaluate remaining tooth strength and verify whether a full crown or a more conservative ceramic onlay best preserves healthy enamel.',
      },
      {
        step: '02',
        title: 'Conservative Preparation & 3D Scan',
        description:
          'Damaged filling material is cleared, the tooth is smoothly shaped, and a high-precision 3D optical scan replaces putty impressions.',
      },
      {
        step: '03',
        title: 'Artisan Ceramic Fabrication',
        description:
          'A comfortable custom provisional protects your tooth while our master dental technician crafts your bespoke ceramic crown.',
      },
      {
        step: '04',
        title: 'Adhesive Bonding & Bite Calibration',
        description:
          'Marginal fit, shade harmony, and chewing balance are meticulously verified before permanent bonding.',
      },
    ],
    consultationProcess: [
      'Discussing conservative alternatives such as inlays/onlays when full coverage is unnecessary.',
      'Custom shade mapping under natural daylight conditions.',
      'Reviewing material choices (e.max lithium disilicate vs. multi-layered zirconia).',
    ],
    leadDentistSlug: 'dr-marcus-chen',
    faqs: [
      {
        question: 'Do ceramic crowns look natural next to real teeth?',
        answer:
          'Yes. Modern layered porcelain and lithium disilicate mimic natural enamel light transmission and surface texture without grey gumline shadows.',
      },
      {
        question: 'How should I care for a dental crown?',
        answer:
          'Brush twice daily, floss or use interdental brushes around the crown margin, and attend routine hygiene check-ups to keep supporting gums and root structure healthy.',
      },
    ],
  },
  {
    slug: 'dental-bridges',
    name: 'Dental Bridges',
    shortTitle: 'Dental Bridges',
    category: 'Restorative',
    duration: '2 appointments',
    visits: '2–3 visits',
    featured: false,
    tagline:
      'Fixed ceramic prosthetics anchored cleanly to neighbouring teeth or implants to span one or more missing teeth.',
    overview:
      'A dental bridge restores continuity to your smile and chewing arch by suspending a lifelike ceramic tooth across an edentulous space, anchored securely to adjacent teeth or implants. When dental implants are not desired or anatomically indicated, an all-ceramic or adhesive Maryland bridge offers a predictable, fixed solution.',
    reasonsForConsultation: [
      'Closing a single-tooth gap when adjacent teeth already require crowns',
      'Exploring a non-surgical fixed alternative to a single dental implant',
      'Preventing neighbouring teeth from tilting into an open space',
      'Replacing an ageing or loose conventional bridge',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Abutment & Bite Assessment',
        description:
          'Digital radiographs and gum checks confirm the supporting anchor teeth can comfortably bear shared biting loads.',
      },
      {
        step: '02',
        title: 'Preparation & Digital Impression',
        description:
          'Anchor teeth are conservatively prepared (or minimally etched for adhesive bridges) and scanned digitally in 3D.',
      },
      {
        step: '03',
        title: 'Provisional Bridge Comfort',
        description:
          'A smooth temporary bridge protects sensitivity and maintains natural aesthetics during laboratory crafting.',
      },
      {
        step: '04',
        title: 'Definitive Fit & Hygiene Coaching',
        description:
          'Your custom bridge is bonded and checked for balanced bite contact, paired with superfloss cleaning guidance.',
      },
    ],
    consultationProcess: [
      'Comparing single-tooth implants against conventional and resin-bonded bridges.',
      'Checking bone and gum contours under the gap for natural aesthetic emergence.',
      'Explaining daily under-bridge cleaning tools for long-term gum health.',
    ],
    leadDentistSlug: 'dr-marcus-chen',
    faqs: [
      {
        question: 'How do I clean under a dental bridge?',
        answer:
          'Superfloss, floss threaders, or a water flosser allow you to sweep plaque cleanly beneath the suspended ceramic tooth each evening.',
      },
      {
        question: 'When is a dental bridge preferred over an implant?',
        answer:
          'Bridges are frequently considered when neighbouring teeth already have large restorations needing crowns, or when patients prefer a non-surgical timeline.',
      },
    ],
  },
  {
    slug: 'smile-makeover',
    name: 'Smile Makeover',
    shortTitle: 'Smile Makeover',
    category: 'Cosmetic',
    duration: 'Tailored phased plan',
    visits: 'Customized multi-visit',
    featured: true,
    tagline:
      'Harmonious, conservative aesthetic planning integrating alignment, whitening, composite bonding, and artisan ceramics.',
    overview:
      'A Smile Makeover at Crea Dental is never a one-size-fits-all template. Rather than aggressively drilling healthy teeth, our clinicians blend digital facial analysis with conservative sequencing—often combining subtle clear aligner positioning, tailored whitening, minimal-prep composite edge bonding, or ultra-thin porcelain veneers only where indicated. Every plan prioritizes tooth preservation and natural expression.',
    reasonsForConsultation: [
      'Combining multiple aesthetic concerns such as worn edges, spacing, and uneven shades',
      'Refreshing mismatched older fillings or crowns in the smile zone',
      'Seeking a natural, age-appropriate smile enhancement without an artificial look',
      'Previewing a conservative, step-by-step aesthetic roadmap before committing',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Facial & Digital Smile Analysis',
        description:
          'Studio photography, 3D intraoral scanning, and lip-dynamics assessment establish proportions suited to your face.',
      },
      {
        step: '02',
        title: 'Trial Smile Mock-Up Preview',
        description:
          'Before altering tooth structure, a reversible mock-up allows you to preview proportions and discuss refinements.',
      },
      {
        step: '03',
        title: 'Conservative Phased Sequencing',
        description:
          'Aligning teeth or brightening enamel first frequently reduces or eliminates the need for invasive tooth preparation.',
      },
      {
        step: '04',
        title: 'Artisan Finishing & Nightguard Care',
        description:
          'Hand-layered ceramics or composite artistry complete the plan, supported by protective nightwear if clenching is present.',
      },
    ],
    consultationProcess: [
      'Listening carefully to what you love and dislike about your current smile.',
      'Checking gum symmetry, jaw joint comfort, and bite stability before cosmetic work.',
      'Offering staged options from minimalist whitening + bonding to comprehensive ceramic rehabilitation.',
    ],
    leadDentistSlug: 'dr-elena-vance',
    faqs: [
      {
        question: 'Will my teeth need to be shaved down for a Smile Makeover?',
        answer:
          'We strongly advocate minimally invasive dentistry. By sequencing alignment and whitening ahead of bonding or ultra-thin veneers, healthy enamel preservation is maximized whenever clinically appropriate.',
      },
      {
        question: 'Can I preview how changes might look beforehand?',
        answer:
          'Yes. Diagnostic mock-ups and digital previews serve as collaborative visual guides during planning, while keeping in mind that biological tissues respond individually.',
      },
    ],
  },
  {
    slug: 'paediatric-dentistry',
    name: 'Paediatric Dentistry',
    shortTitle: 'Paediatric Care',
    category: 'Paediatric',
    duration: '30–45 minutes',
    visits: 'Routine 6-month checks',
    featured: false,
    tagline:
      'Warm, unhurried dental care for children and teens focused on positive confidence, prevention, and gentle enamel protection.',
    overview:
      'Early childhood dental visits shape lifelong attitudes toward oral health. Our calm paediatric clinic appointments move at your child’s pace using “tell-show-do” communication, gentle preventive sealants, fluoride varnish where appropriate, and early growth monitoring—helping young patients feel respected, curious, and comfortable.',
    reasonsForConsultation: [
      'A child’s first welcoming check-up around age one or when early teeth erupt',
      'Protective fissure sealants for newly erupted permanent molars',
      'Gentle evaluation of dental trauma, bumps, or sensitive baby teeth',
      'Monitoring jaw growth, thumb-sucking habits, and emerging orthodontic spacing',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Confidence-Building Introduction',
        description:
          'Children explore the chair, mirror, and gentle air-water tools at a relaxed pace alongside a parent.',
      },
      {
        step: '02',
        title: 'Gentle Enamel & Growth Check',
        description:
          'We examine baby and adult tooth eruption, gum health, and early bite development without rushing.',
      },
      {
        step: '03',
        title: 'Preventive Sealants & Remineralization',
        description:
          'Painless protective coatings shield deep molar grooves, complemented by age-tailored brushing tips.',
      },
      {
        step: '04',
        title: 'Parent Partnership & Recall',
        description:
          'Practical, non-judgmental guidance on snacks, brushing routines, and sports mouthguards as kids grow.',
      },
    ],
    consultationProcess: [
      'Creating an unpressured, reassuring first impression—especially for shy or nervous children.',
      'Checking diet, brushing habits, and developmental milestones.',
      'Coordinating timely orthodontic screening around ages 7–9 if crowding appears.',
    ],
    leadDentistSlug: 'dr-julian-mercer',
    faqs: [
      {
        question: 'When should my child have their first dental visit?',
        answer:
          'We welcome children soon after their first teeth appear, or by their first birthday, so check-ups feel routine and familiar rather than urgent.',
      },
      {
        question: 'Why treat cavities in baby teeth if they fall out?',
        answer:
          'Healthy baby teeth hold vital space for adult teeth, support comfortable eating and speech, and prevent painful infections near developing permanent buds.',
      },
    ],
  },
  {
    slug: 'gum-treatment',
    name: 'Gum Treatment',
    shortTitle: 'Gum Treatment',
    category: 'Periodontal',
    duration: '45–75 minutes',
    visits: 'Targeted care + maintenance',
    featured: false,
    tagline:
      'Targeted periodontal therapy and warm-water biofilm removal to calm bleeding gums and protect supporting bone.',
    overview:
      'Healthy gums are the silent foundation of every natural tooth, implant, and cosmetic restoration. Whether addressing early gingivitis or deeper periodontal pockets, Crea Dental combines gentle ultrasonic and AirFlow biofilm therapy with targeted root surface debridement and personalized home-care coaching to help stabilize gum inflammation.',
    reasonsForConsultation: [
      'Bleeding gums when brushing or flossing',
      'Persistent bad breath or metallic taste',
      'Gum recession, tenderness, or teeth feeling slightly mobile',
      'Preventive periodontal clearance prior to implants, orthodontics, or veneers',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Six-Point Periodontal Mapping',
        description:
          'Gentle pocket depth measurements and bleeding indices establish a precise baseline around every tooth.',
      },
      {
        step: '02',
        title: 'Guided Biofilm & Ultrasonic Cleaning',
        description:
          'Warm-water erythritol air-polishing and piezo scalers remove plaque and hardened tartar softly beneath the gumline.',
      },
      {
        step: '03',
        title: 'Tailored Interdental Coaching',
        description:
          'We calibrate exact interdental brush sizes so daily home care reaches vulnerable areas effortlessly.',
      },
      {
        step: '04',
        title: 'Re-Evaluation & Stability Maintenance',
        description:
          'Follow-up pocket measurements confirm healing progress and set a supportive 3–6 month hygiene rhythm.',
      },
    ],
    consultationProcess: [
      'Identifying systemic factors such as smoking, diabetes, stress, or dry mouth.',
      'Reviewing radiographic bone levels supporting the roots.',
      'Building a realistic, comfort-focused periodontal maintenance schedule.',
    ],
    leadDentistSlug: 'dr-julian-mercer',
    faqs: [
      {
        question: 'Are bleeding gums normal?',
        answer:
          'No—bleeding on gentle brushing or flossing is typically an early sign of gum inflammation and warrants a calm periodontal assessment.',
      },
      {
        question: 'Is deep gum cleaning painful?',
        answer:
          'We use warmed water systems and offer topical numbing gel or gentle local anaesthesia whenever deeper pockets are treated.',
      },
    ],
  },
  {
    slug: 'preventive-dental-care',
    name: 'Preventive Dental Care',
    shortTitle: 'Preventive Care',
    category: 'General & Preventive',
    duration: '45 minutes',
    visits: 'Every 6–12 months',
    featured: true,
    tagline:
      'Proactive comprehensive examinations, oral cancer screening, and gentle AirFlow hygiene designed for lifelong oral wellness.',
    overview:
      'Prevention is the cornerstone of modern luxury dentistry—catching subtle enamel wear, micro-leakage, or gum changes early keeps dentistry simple and conservative. Our comprehensive preventive appointments pair meticulous clinical diagnostics and oral cancer screening with warm-water Guided Biofilm Therapy for spotless, comfortable hygiene maintenance.',
    reasonsForConsultation: [
      'Routine six-monthly or annual wellness examinations and hygiene polish',
      'Early detection of hairline cracks, night-time grinding wear, or hidden decay',
      'Gentle stain removal without harsh gritty pastes',
      'Protecting long-term health of crowns, veneers, implants, or aligner attachments',
    ],
    procedureOverview: [
      {
        step: '01',
        title: 'Comprehensive Clinical & Soft-Tissue Check',
        description:
          'Thorough tooth-by-tooth assessment, jaw joint evaluation, bite check, and routine oral mucosal screening.',
      },
      {
        step: '02',
        title: 'Low-Dose Digital Diagnostics',
        description:
          'Targeted bitewing radiographs taken only when clinically indicated to inspect between teeth.',
      },
      {
        step: '03',
        title: 'Warm-Water Guided Biofilm Hygiene',
        description:
          'Gentle warm erythritol spray lifts biofilm and coffee/tea stains comfortably from enamel and around implants.',
      },
      {
        step: '04',
        title: 'Personalized Prevention Roadmap',
        description:
          'Clear recommendations on enamel remineralization, nightguards if needed, and ideal recall intervals.',
      },
    ],
    consultationProcess: [
      'Reviewing medical updates, sleep/grinding habits, and sensitivity triggers.',
      'Showing intraoral photography on screen so you stay fully informed.',
      'Setting a tailored preventive recall frequency based on your individual risk profile.',
    ],
    leadDentistSlug: 'dr-elena-vance',
    faqs: [
      {
        question: 'How often should I attend preventive dental appointments?',
        answer:
          'Most adults benefit from hygiene and check-up visits every 6 months, though patients with high stability may extend to 9–12 months while periodontal or implant patients often benefit from 3–4 month maintenance.',
      },
      {
        question: 'Do you take X-rays at every check-up?',
        answer:
          'No. Radiographs are prescribed selectively based on clinical examination and individual risk guidelines rather than automatically at every visit.',
      },
    ],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}
