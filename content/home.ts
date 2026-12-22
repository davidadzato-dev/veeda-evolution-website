/** Home page content: the four services and the events in the "Our work" scroller. */
import { C } from '@/components/ui/kit';

export const HOME_SERVICES: [string, string, string, string][] = [
  [
    'EVENT MANAGEMENT',
    '01',
    C.orange,
    'From conceptualisation to execution, we create and manage scripted and unscripted events.',
  ],
  [
    'AUDIO-VISUAL',
    '02',
    C.yellow,
    'Young and vibrant talents who bring ideas to life and create quality content for a diverse audience.',
  ],
  [
    'BRAND ACTIVATIONS',
    '03',
    C.green,
    'Connecting brands and consumers, creating a sense of belonging and inducing purchasing behaviour.',
  ],
  ['ADVERTISING', '04', C.cream, 'Advertising and media buying. Description to come from E-volution.'],
];
export const EVENTS = [
  { name: 'GUBA AWARDS', name2: 'GUBA Awards', img: 'guba', where: 'London · 2023', format: 'Awards night', case: '' },
  {
    name: '3i AFRICA SUMMIT',
    name2: '3i Africa Summit',
    img: 'i3speaker',
    where: 'AICC, Accra · 2026',
    format: 'Keynotes, panels and pitches',
    case: '/work/3i-africa-summit/',
  },
  {
    name: 'ZENITH BANK HEALTH WALK',
    name2: 'Zenith Bank Health Walk',
    img: 'zenith',
    where: 'Accra · 2025',
    format: 'Health walk',
    case: '',
  },
  {
    name: 'INTERCEM AFRICA',
    name2: 'Intercem Africa',
    img: 'intercem',
    where: 'Ghana · 2026',
    format: 'Conference',
    case: '',
  },
  {
    name: 'COCA-COLA ECCBC',
    name2: 'Coca-Cola ECCBC',
    img: 'cocacola',
    where: '2026',
    format: 'Leadership meeting',
    case: '',
  },
  {
    name: 'VODAFONE HEALTHLINE',
    name2: 'Vodafone Healthline',
    img: 'vodafone',
    where: 'To confirm',
    format: 'TV programme',
    case: '',
  },
];
