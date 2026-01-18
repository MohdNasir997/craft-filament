export interface Material {
  id: string;
  code: string;
  name: string;
  description: string;
  precision: string;
  color: string;
}

export const materials: Material[] = [
  {
    id: 'mt-01',
    code: 'MT-01',
    name: 'PLA',
    description: 'Bio-sourced, high-stiffness polymer with ultra-low warping properties.',
    precision: 'High Precision',
    color: 'primary'
  },
  {
    id: 'mt-02',
    code: 'MT-02',
    name: 'PETG',
    description: 'Mechanical durability combined with excellent chemical resistance.',
    precision: 'Durable',
    color: 'white/50'
  },
  {
    id: 'mt-03',
    code: 'MT-03',
    name: 'ABS',
    description: 'Thermal stability for automotive and industrial engineering parts.',
    precision: 'Heat Resistant',
    color: 'white/50'
  },
  {
    id: 'mt-04',
    code: 'MT-04',
    name: 'CF-PA',
    description: 'Micro-carbon fiber reinforced Nylon for maximum structural strength.',
    precision: 'Carbon Core',
    color: 'primary'
  }
];
