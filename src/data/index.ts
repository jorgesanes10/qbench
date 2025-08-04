const samplesProcessedPerDay = {
  title: 'Processed samples per day',
  chartType: 'line',
  keys: ['samples'],
  colors: ['#00bc7d'],
  data: [
    {
      name: '1',
      samples: 4000,
    },
    {
      name: '2',
      samples: 3000,
    },
    {
      name: '3',
      samples: 2000,
    },
    {
      name: '4',
      samples: 2780,
    },
    {
      name: '5',
      samples: 1890,
    },
    {
      name: '6',
      samples: 2390,
    },
    {
      name: '7',
      samples: 3490,
    },
  ],
};

const rejectedSamplesPerDay = {
  title: 'Rejected samples per day',
  chartType: 'line',
  keys: ['samples'],
  colors: ['#e7000b'],
  data: [
    {
      name: '1',
      samples: 1500,
    },
    {
      name: '2',
      samples: 900,
    },
    {
      name: '3',
      samples: 1000,
    },
    {
      name: '4',
      samples: 2000,
    },
    {
      name: '5',
      samples: 400,
    },
    {
      name: '6',
      samples: 1650,
    },
    {
      name: '7',
      samples: 3000,
    },
  ],
};

const samplesReceivedVsCompleted = {
  title: 'Samples received vs. Samples completed per day',
  chartType: 'bar',
  keys: ['samplesReceived', 'samplesCompleted'],
  colors: ['#fe9a00', '#00bc7d'],
  data: [
    {
      name: '1',
      samplesReceived: 4000,
      samplesCompleted: 4000,
    },
    {
      name: '2',
      samplesReceived: 2500,
      samplesCompleted: 2000,
    },
    {
      name: '3',
      samplesReceived: 3000,
      samplesCompleted: 1500,
    },
    {
      name: '4',
      samplesReceived: 400,
      samplesCompleted: 20,
    },
    {
      name: '5',
      samplesReceived: 1540,
      samplesCompleted: 1200,
    },
    {
      name: '6',
      samplesReceived: 2000,
      samplesCompleted: 2000,
    },
    {
      name: '7',
      samplesReceived: 4000,
      samplesCompleted: 2400,
    },
  ],
};

const samplesByStatus = {
  title: 'Samples by status',
  chartType: 'pie',
  colors: ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'],
  keys: [],
  data: [
    { name: 'In Queue', value: 400 },
    { name: 'In Analysis', value: 300 },
    { name: 'InReview', value: 300 },
    { name: 'Completed', value: 200 },
  ],
};

export const chartsData = [
  samplesProcessedPerDay,
  samplesReceivedVsCompleted,
  samplesByStatus,
  rejectedSamplesPerDay,
];

export const recentSamples = [
  {
    sampleId: 'L-20384',
    patientName: 'Ana Torres',
    testType: 'CBC',
    status: 'In Analysis',
    receivedAt: '2025-08-04T08:12:00',
    resultEta: '2025-08-04T11:00:00',
    priority: 'High',
    technician: 'J. Martínez',
  },
  {
    sampleId: 'L-20385',
    patientName: 'Luis Paredes',
    testType: 'PCR COVID-19',
    status: 'Completed',
    receivedAt: '2025-08-03T17:40:00',
    resultEta: '2025-08-03T19:15:00',
    priority: 'Normal',
    technician: 'M. Quintero',
  },
  {
    sampleId: 'L-20386',
    patientName: 'Elisa Ramos',
    testType: 'Blood Culture',
    status: 'In Queue',
    receivedAt: '2025-08-04T09:05:00',
    resultEta: '2025-08-04T08:12:00',
    priority: 'High',
    technician: '2025-08-04T08:12:00',
  },
  {
    sampleId: 'L-20387',
    patientName: 'Omar Silva',
    testType: 'Glucose',
    status: 'In Analysis',
    receivedAt: '2025-08-04T08:55:00',
    resultEta: '2025-08-04T10:30:00',
    priority: 'Normal',
    technician: 'A. Guzmán',
  },
  {
    sampleId: 'L-20388',
    patientName: 'Julia Méndez',
    testType: 'Urinalysis',
    status: 'Completed',
    receivedAt: '2025-08-03T16:10:00',
    resultEta: '2025-08-03T17:45:00',
    priority: 'Low',
    technician: 'L. Rodríguez',
  },
  {
    sampleId: 'L-20389',
    patientName: 'Hugo Reina',
    testType: 'Lipid Panel',
    status: 'In Review',
    receivedAt: '2025-08-03T15:22:00',
    resultEta: '2025-08-03T18:40:00',
    priority: 'Normal',
    technician: 'R. Mendoza',
  },
  {
    sampleId: 'L-20390',
    patientName: 'Clara Soto',
    testType: 'DNA Extraction',
    status: 'Failed',
    receivedAt: '2025-08-03T14:08:00',
    resultEta: '2025-08-04T08:12:00',
    priority: 'High',
    technician: 'M. Quintero',
  },
];
