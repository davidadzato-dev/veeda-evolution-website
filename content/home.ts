/** Home page content: the case studies and the events in the "Our work" scroller. */
import { C } from '@/components/ui/kit';

/** Home "Case studies": one pinned screen, the E morphs through these as you scroll. Only 3i has a full case page so far. */
export const CASES = [
  {
    name: ['3i AFRICA', 'SUMMIT'],
    img: 'i3speaker',
    col: C.orange,
    meta: 'Keynotes, panels and pitches · AICC, Accra · 2026',
    href: '/work/3i-africa-summit/',
  },
  { name: ['GUBA', 'AWARDS'], img: 'guba', col: C.yellow, meta: 'Awards night · London · 2023', href: '' },
  { name: ['ZENITH BANK', 'HEALTH WALK'], img: 'zenith', col: C.green, meta: 'Health walk · Accra · 2025', href: '' },
  { name: ['INTERCEM', 'AFRICA'], img: 'intercem', col: C.cream, meta: 'Conference · Ghana · 2026', href: '' },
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
