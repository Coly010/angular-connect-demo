import { Conference } from '@demo/conference';

export const MOCK_CONFERENCES: Conference[] = [
  {
    id: '1',
    name: 'Acme Conf 2025',
    description: 'The ultimate technology and innovation conference',
    startDate: new Date('2025-03-15'),
    endDate: new Date('2025-03-17'),
    location: 'San Francisco, CA',
    category: 'Technology',
    attendeeCount: 3000,
    website: 'https://acmeconf.com/2025/',
    logo: 'https://via.placeholder.com/100x100/6366F1/FFFFFF?text=AC'
  },
  {
    id: '2',
    name: 'Google I/O 2024',
    description: 'Google\'s annual developer conference showcasing the latest in technology',
    startDate: new Date('2024-05-14'),
    endDate: new Date('2024-05-16'),
    location: 'Mountain View, CA',
    category: 'Developer',
    attendeeCount: 5000,
    website: 'https://io.google/2024/',
    logo: 'https://via.placeholder.com/100x100/4285F4/FFFFFF?text=IO'
  },
  {
    id: '3',
    name: 'AWS re:Invent 2024',
    description: 'Amazon Web Services annual cloud computing conference',
    startDate: new Date('2024-12-02'),
    endDate: new Date('2024-12-06'),
    location: 'Las Vegas, NV',
    category: 'Technology',
    attendeeCount: 50000,
    website: 'https://reinvent.awsevents.com/',
    logo: 'https://via.placeholder.com/100x100/FF9900/FFFFFF?text=AWS'
  },
  {
    id: '4',
    name: 'Microsoft Build 2024',
    description: 'Microsoft\'s annual conference for developers and IT professionals',
    startDate: new Date('2024-05-21'),
    endDate: new Date('2024-05-23'),
    location: 'Seattle, WA',
    category: 'Developer',
    attendeeCount: 10000,
    website: 'https://build.microsoft.com/',
    logo: 'https://via.placeholder.com/100x100/00BCF2/FFFFFF?text=MS'
  },
  {
    id: '5',
    name: 'React Conf 2024',
    description: 'The official React.js conference for the JavaScript community',
    startDate: new Date('2024-05-15'),
    endDate: new Date('2024-05-16'),
    location: 'Henderson, NV',
    category: 'Developer',
    attendeeCount: 1500,
    website: 'https://conf.react.dev/',
    logo: 'https://via.placeholder.com/100x100/61DAFB/FFFFFF?text=React'
  }
];