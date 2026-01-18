export interface Spec {
  material: string;
  nozzleTemp: string;
  bedTemp: string;
  tensileStrength: string;
}

export const specs: Spec[] = [
  {
    material: 'Pro-PLA (Matte)',
    nozzleTemp: '195°C - 215°C',
    bedTemp: '60°C',
    tensileStrength: '52 MPa'
  },
  {
    material: 'Industrial PETG',
    nozzleTemp: '230°C - 250°C',
    bedTemp: '80°C',
    tensileStrength: '48 MPa'
  },
  {
    material: 'Engineered ABS',
    nozzleTemp: '245°C - 265°C',
    bedTemp: '110°C',
    tensileStrength: '42 MPa'
  },
  {
    material: 'PA-12 Carbon',
    nozzleTemp: '270°C - 300°C',
    bedTemp: '100°C',
    tensileStrength: '78 MPa'
  }
];
