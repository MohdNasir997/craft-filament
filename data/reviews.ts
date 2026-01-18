export interface FieldReport {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
  material: string;
  reportId?: string;
}

export interface VisualDoc {
  id: string;
  reportId: string;
  image: string;
  reportNumber: string;
}

export const fieldReports: FieldReport[] = [
  {
    id: 'report-842',
    userId: 'user-001',
    userName: 'MARK_TECH_01',
    rating: 5,
    review: 'Excellent dimensional stability for drone frame components. Layer adhesion is superior to standard PETG. Zero warping on a 220mm span.',
    date: 'Oct 24, 2023',
    verified: true,
    material: 'CF-PETG',
    reportId: '7739-B'
  },
  {
    id: 'report-721',
    userId: 'user-002',
    userName: 'V_PROTO_LABS',
    rating: 4,
    review: 'Heat resistance is exactly as specced. Used for an engine bay bracket; maintained structural integrity at 75C ambient. Recommended.',
    date: 'Nov 02, 2023',
    verified: true,
    material: 'CF-PETG',
    reportId: '8821-C'
  },
  {
    id: 'report-655',
    userId: 'user-003',
    userName: 'ENG_SMITH',
    rating: 5,
    review: 'Surface finish is a beautiful matte charcoal. Nozzle wear is notable—ensure you are using hardened steel as recommended in TDS.',
    date: 'Dec 15, 2023',
    verified: true,
    material: 'CF-PETG',
    reportId: '9104-A'
  }
];

export const visualDocs: VisualDoc[] = [
  {
    id: 'visual-1',
    reportId: 'report-842',
    image: '/assets/drone_frame.png',
    reportNumber: '#842'
  },
  {
    id: 'visual-2',
    reportId: 'report-721',
    image: '/assets/carbon_fiber_bracket.jpg',
    reportNumber: '#721'
  },
  {
    id: 'visual-3',
    reportId: 'report-655',
    image: '/assets/cf_petg.png',
    reportNumber: '#655'
  },
  {
    id: 'visual-4',
    reportId: 'report-512',
    image: '/assets/cf_petg.png',
    reportNumber: '#512'
  }
];
