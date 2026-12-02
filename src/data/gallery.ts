import { GalleryCase } from '../types/clinic';

export const GALLERY_CASES: GalleryCase[] = [
  {
    id: 'illustrative-alignment-harmony',
    title: 'Arch Alignment & Midline Spacing Demonstration',
    category: 'Orthodontics',
    treatmentLabel: 'Clear Aligners (Illustrative)',
    summary:
      'Illustrative demonstration depicting how progressive orthodontic alignment can address mild anterior crowding and spacing balance while preserving natural tooth proportions.',
    beforeImage: '/images/demo-align-before.jpg',
    afterImage: '/images/demo-align-after.jpg',
    beforeAlt:
      'Illustrative dental demonstration showing mild anterior crowding and midline spacing prior to orthodontic alignment.',
    afterAlt:
      'Illustrative dental demonstration showing balanced, aligned upper teeth following clear aligner therapy.',
    isIllustrative: true,
    disclaimer:
      'Illustrative demonstration image for educational comparison only. Not a photograph of an actual patient outcome; clinical results vary by individual anatomy and adherence.',
  },
  {
    id: 'illustrative-shade-contour',
    title: 'Enamel Brightness & Edge Harmony Demonstration',
    category: 'Cosmetic',
    treatmentLabel: 'Teeth Whitening & Edge Contouring (Illustrative)',
    summary:
      'Illustrative demonstration showing visual differences between warm extrinsic enamel staining with minor incisal wear and a brightened, conservatively smoothed smile profile.',
    beforeImage: '/images/demo-shade-before.jpg',
    afterImage: '/images/demo-shade-after.jpg',
    beforeAlt:
      'Illustrative dental demonstration showing warm tooth discoloration and mild incisal edge wear.',
    afterAlt:
      'Illustrative dental demonstration showing brightened natural enamel shade and balanced incisal edges.',
    isIllustrative: true,
    disclaimer:
      'Illustrative demonstration image for educational comparison only. Not a photograph of an actual patient outcome; shade response depends on natural enamel characteristics.',
  },
  {
    id: 'illustrative-smile-rejuvenation',
    title: 'Combined Cosmetic Alignment & Brightness Reference',
    category: 'Restorative',
    treatmentLabel: 'Smile Makeover Planning (Illustrative)',
    summary:
      'Illustrative educational reference demonstrating staged planning goals—combining gentle tooth positioning with natural enamel brightening without over-opaque restorations.',
    beforeImage: '/images/demo-align-before.jpg',
    afterImage: '/images/demo-shade-after.jpg',
    beforeAlt:
      'Illustrative dental demonstration showing irregular spacing and uneven incisal balance.',
    afterAlt:
      'Illustrative dental demonstration showing harmonized dental symmetry and natural enamel translucency.',
    isIllustrative: true,
    disclaimer:
      'Illustrative demonstration image for educational comparison only. Individual treatment suitability and outcomes are assessed during clinical examination.',
  },
];
