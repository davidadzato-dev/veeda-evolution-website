/** About page content. Years in the pinned "Since 2010" section, cities, numbers and promises. */
import { C } from '@/components/ui/kit';

export const YEARS = [
  { y: '2010', img: 'crew', cap: 'Five people, one laptop, no clients.' },
  { y: '2011', img: 'crew', cap: '2011 · details to confirm with E-volution.' },
  { y: '2023', img: 'guba', cap: 'GUBA Awards, London.' },
  { y: '2025', img: 'zenith', cap: 'Zenith Bank Health Walk, Accra.' },
  { y: '2026', img: 'i3speaker', cap: '3i Africa Summit, AICC Accra.' },
];
export const CITIES: [string, string, string][] = [
  ['01  ACCRA', 'Home, since 2010', 'zenith'],
  ['02  ABU DHABI', 'E-volution International MENA', C.yellow],
  ['03  LONDON', 'GUBA Awards, 2023', 'guba'],
  ['04  DUBAI', 'Expo 2020 Dubai', C.green],
];
export const NUMBERS: [string, string, string][] = [
  ['16', 'YEARS', 'Years on the road, since September 2010.'],
  ['14', 'CLIENTS', 'Headline clients, from FIFA to the African Union.'],
  ['2', 'OFFICES', 'Accra and Abu Dhabi.'],
  ['4', 'REGIONS', 'Africa, Europe, North America and the Middle East.'],
];
export const PROMISES: [string, string, string, string][] = [
  ['CREATIVITY', 'Original content, and new ways to make everyday work better.', C.orange, C.night],
  ['BRAND FIRST', 'Your brand leads every decision, so the results are strong.', C.yellow, C.night],
  ['INTEGRITY', 'Without them the work is worthless. We deliver what we agree.', C.green, C.night],
  ['BEYOND THE BOX', 'We go past the minimum most agencies settle for.', C.night, C.cream],
];
