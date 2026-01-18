export interface EngineeringSpec {
  property: string;
  value: string;
  percentage: number;
}

export interface RadarPoint {
  axis: string;
  value: number;
  label: string;
  position: { x: number; y: number };
}

export const cfPetgEngineeringSpecs: EngineeringSpec[] = [
  {
    property: 'Tensile Strength',
    value: '85 MPa',
    percentage: 85
  },
  {
    property: 'Heat Deflection (0.45MPa)',
    value: '80 °C',
    percentage: 75
  },
  {
    property: "Stiffness (Young's Modulus)",
    value: '6.2 GPa',
    percentage: 95
  }
];

export const cfPetgRadarPoints: RadarPoint[] = [
  {
    axis: 'top',
    value: 85,
    label: 'Strength',
    position: { x: 50, y: 10 }
  },
  {
    axis: 'right',
    value: 75,
    label: 'Heat Resistance',
    position: { x: 90, y: 50 }
  },
  {
    axis: 'bottom',
    value: 60,
    label: 'Flexibility',
    position: { x: 50, y: 90 }
  },
  {
    axis: 'left',
    value: 80,
    label: 'Impact',
    position: { x: 10, y: 50 }
  }
];
