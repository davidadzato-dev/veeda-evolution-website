/** Work page content: event types (pinned section), selected work cards, the full event list, floating photos. */

export const CASE = '/work/3i-africa-summit/';
export const TYPES = [
  {
    t: 'SUMMITS',
    head: 'Summits & conferences.',
    img: 'i3speaker',
    name: '3i AFRICA SUMMIT',
    meta: 'KEYNOTES & PANELS  ·  ACCRA  ·  2026',
  },
  { t: 'AWARDS', head: 'Awards nights.', img: 'guba', name: 'GUBA AWARDS', meta: 'AWARDS NIGHT  ·  LONDON  ·  2023' },
  { t: 'FESTIVALS', head: 'Festivals.', img: 'eatghana', name: 'EAT GHANA', meta: 'DETAILS TO CONFIRM' },
  {
    t: 'SPORT',
    head: 'Sport and health walks.',
    img: 'zenith',
    name: 'ZENITH BANK HEALTH WALK',
    meta: 'HEALTH WALK  ·  ACCRA  ·  2025',
  },
  { t: 'BROADCAST', head: 'Broadcast.', img: 'vodafone', name: 'VODAFONE HEALTHLINE', meta: 'TV PROGRAMME' },
  { t: 'CORPORATE', head: 'Corporate.', img: 'cocacola', name: 'COCA-COLA ECCBC', meta: 'LEADERSHIP MEETING  ·  2026' },
];
export const WORK: [string, string, string, string | null][] = [
  ['GUBA Awards', 'Awards night · London · 2023', 'guba', null],
  ['3i Africa Summit', 'Keynotes & panels · Accra · 2026', 'i3speaker', CASE],
  ['Zenith Bank Health Walk', 'Health walk · Accra · 2025', 'zenith', null],
  ['Intercem Africa', 'Conference · Ghana · 2026', 'intercem', null],
  ['Coca-Cola ECCBC', 'Leadership meeting · 2026', 'cocacola', null],
  ['Vodafone Healthline', 'TV programme', 'vodafone', null],
];
export const ROWS = [
  ['2026', '3i Africa Summit', 'Keynotes & panels', 'Accra'],
  ['2026', 'Coca-Cola ECCBC', 'Leadership meeting', '—'],
  ['2026', 'Intercem Africa', 'Conference', 'Ghana'],
  ['2025', 'Zenith Bank', 'Health walk', 'Accra'],
  ['2023', 'GUBA Awards', 'Awards night', 'London'],
  ['—', 'Vodafone Healthline', 'TV programme', '—'],
];
export const FLO: [string, number, number, number, number, number, string][] = [
  ['guba', 90, 170, 300, 230, -8, 'E'],
  ['i3speaker', 1330, 140, 320, 240, 6, 'Ew'],
  ['zenith', 120, 700, 280, 210, 7, 'Ef'],
  ['intercem', 1290, 690, 300, 220, -6, 'Ew'],
  ['cocacola', 560, 820, 220, 160, -4, 'E'],
  ['vodafone', 980, 860, 220, 160, 5, 'Ew'],
];
