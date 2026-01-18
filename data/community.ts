export interface CommunityPrint {
  id: string;
  title: string;
  image: string;
  likes: number;
  tags: {
    material: string;
    specs?: string;
  };
}

export interface MakerOfTheMonth {
  name: string;
  description: string;
  image: string;
  portfolioUrl: string;
  interviewUrl: string;
}

export interface FarmStats {
  tolerance: string;
  uptime: string;
  betaProfiles: number;
  successRate: string;
}

export const communityPrints: CommunityPrint[] = [
  {
    id: 'print-01',
    title: 'Industrial Impeller',
    image: '/assets/impellar.jpg',
    likes: 412,
    tags: {
      material: 'PETG Series',
      specs: '0.2mm Layer'
    }
  },
  {
    id: 'print-02',
    title: 'X-Frame Drone Body',
    image: '/assets/drone_frame.png',
    likes: 892,
    tags: {
      material: 'ASA Pro',
      specs: 'UV Resistance'
    }
  },
  {
    id: 'print-03',
    title: 'Planetary Gearset',
    image: '/assets/planetary_gearbox.jpg',
    likes: 256,
    tags: {
      material: 'PLA Precision'
    }
  },
  {
    id: 'print-04',
    title: 'Brutalist Tower Study',
    image: '/assets/print_farm_4.jpg',
    likes: 1200,
    tags: {
      material: 'PLA Matte'
    }
  },
  {
    id: 'print-05',
    title: 'Carbon Fiber Bracket',
    image: '/assets/carbon_fiber_bracket.jpg',
    likes: 678,
    tags: {
      material: 'CF-PA12',
      specs: 'High Strength'
    }
  },
  {
    id: 'print-06',
    title: 'Precision Coupling',
    image: '/assets/precision_coupling.jpg',
    likes: 345,
    tags: {
      material: 'PETG Pro',
      specs: '0.1mm Layer'
    }
  }
];

export const makerOfTheMonth: MakerOfTheMonth = {
  name: 'Vector Industrial',
  description: 'Pioneering functional automotive parts with ASA Pro. Discover how Vector is pushing the limits of desktop manufacturing.',
  image: '/assets/drone_frame.png',
  portfolioUrl: '#portfolio',
  interviewUrl: '#interview'
};

export const farmStats: FarmStats = {
  tolerance: '0.02mm',
  uptime: '4.2k',
  betaProfiles: 12,
  successRate: '98%'
};
