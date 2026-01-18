export interface SlicerConfig {
  materialSlug: string;
  nozzleTemp: string;
  bedTemp: string;
  printSpeed: string;
  paramCode: string;
}

export const slicerConfigs: Record<string, SlicerConfig> = {
  'carbon-fiber-petg': {
    materialSlug: 'carbon-fiber-petg',
    nozzleTemp: '240-260',
    bedTemp: '70-80',
    printSpeed: '40-60',
    paramCode: 'PARAM_01'
  },
  'carbon-fiber-pla': {
    materialSlug: 'carbon-fiber-pla',
    nozzleTemp: '210-230',
    bedTemp: '60-70',
    printSpeed: '50-70',
    paramCode: 'PARAM_01'
  },
  'petg': {
    materialSlug: 'petg',
    nozzleTemp: '230-250',
    bedTemp: '70-90',
    printSpeed: '40-60',
    paramCode: 'PARAM_01'
  },
  'pla': {
    materialSlug: 'pla',
    nozzleTemp: '190-220',
    bedTemp: '25-60',
    printSpeed: '50-70',
    paramCode: 'PARAM_01'
  },
  'carbon-fiber-asa': {
    materialSlug: 'carbon-fiber-asa',
    nozzleTemp: '240-260',
    bedTemp: '90-110',
    printSpeed: '40-60',
    paramCode: 'PARAM_01'
  }
};
