/** Services page content: one entry per service section. */
import { C } from '@/components/ui/kit';

export type Service = {
  n: string;
  name: string;
  d: string;
  list: string[];
  img: string;
  bg: string;
  a: string;
  fg: string;
};
export const SERVICES: Service[] = [
  {
    n: '01',
    name: 'EVENT MANAGEMENT',
    d: 'From conceptualisation to execution, we create and manage scripted and unscripted events.',
    list: [
      'Seminars',
      'Conferences',
      'Workshops',
      'Awards ceremonies',
      'Anniversary celebrations',
      'Corporate end-of-year celebrations',
    ],
    img: 'guba',
    bg: C.night,
    a: C.orange,
    fg: C.night,
  },
  {
    n: '02',
    name: 'AUDIO-VISUAL',
    d: 'Young and vibrant talents who bring ideas to life and create quality content for a diverse audience.',
    list: ['Event production', 'TV programmes', 'Radio and TV commercials', 'Professional audio-visual coverage'],
    img: 'vodafone',
    bg: C.night,
    a: C.yellow,
    fg: C.night,
  },
  {
    n: '03',
    name: 'BRAND ACTIVATIONS',
    d: 'Connecting brands and consumers, creating a sense of belonging and inducing purchasing behaviour.',
    list: [
      'Street activations and floats',
      'Direct marketing',
      'Product and corporate launches',
      'Sales and loyalty promotions',
      'Sampling',
      'Equipment rental',
    ],
    img: 'zenith',
    bg: C.forest,
    a: C.green,
    fg: C.forest,
  },
  {
    n: '04',
    name: 'ADVERTISING',
    d: 'Advertising and media buying. Description to come from E-volution.',
    list: ['TV', 'Radio', 'Print and digital', 'Outdoor'],
    img: 'eatghana',
    bg: C.cream,
    a: C.orange,
    fg: C.night,
  },
];
