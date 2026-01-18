export interface Material {
  id: string;
  name: string;
  image: string;
  badge: string;
  icon: string;
  description: string;
}

export interface TDSSpec {
  property: string;
  testMethod: string;
  pla: string;
  petg: string;
  asa: string;
}

export const materials: Material[] = [
  {
    id: 'pla',
    name: 'PLA Series',
    image: '/assets/pla_filament.png',
    badge: 'PRECISION',
    icon: 'precision-manufacturing',
    description: 'Optimized for rapid prototyping with ultra-low warping and high geometric detail. Bio-based sustainability.'
  },
  {
    id: 'petg',
    name: 'PETG Series',
    image: '/assets/petg_filament.png',
    badge: 'DURABLE',
    icon: 'shield',
    description: 'Combines ease of PLA with durability of ABS. Excellent chemical resistance and high toughness.'
  },
  {
    id: 'asa',
    name: 'ASA Pro',
    image: '/assets/ASA_filament.png',
    badge: 'RESISTANT',
    icon: 'sun',
    description: 'Weather-resistant ASA for outdoor components. UV stable with high mechanical strength and thermal stability.'
  }
];

export const tdsSpecs: TDSSpec[] = [
  {
    property: 'Print Temp. (°C)',
    testMethod: 'In-house',
    pla: '190 - 220',
    petg: '230 - 250',
    asa: '240 - 260'
  },
  {
    property: 'Bed Temp. (°C)',
    testMethod: 'In-house',
    pla: '25 - 60',
    petg: '70 - 90',
    asa: '90 - 110'
  },
  {
    property: 'Tensile Strength (MPa)',
    testMethod: 'ISO 527',
    pla: '50 ± 2',
    petg: '45 ± 3',
    asa: '40 ± 2'
  },
  {
    property: 'Impact Resistance (kJ/m²)',
    testMethod: 'ISO 179',
    pla: '3.2',
    petg: '8.5',
    asa: '12.0'
  },
  {
    property: 'Heat Deflection (°C)',
    testMethod: 'ISO 75 (0.45 MPa)',
    pla: '55',
    petg: '70',
    asa: '98'
  }
];
