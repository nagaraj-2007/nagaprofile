export const SHEET_ID = '1FuTWOwO-A6KmxmrnyaeGSdnAvBxYKkRuIf6ZPF_IMNo';

export const SHEET_URLS = {
  skills: `https://opensheet.vercel.app/${SHEET_ID}/Skills`,
  projects: `https://opensheet.vercel.app/${SHEET_ID}/Projects`,
  journey: `https://opensheet.vercel.app/${SHEET_ID}/Journey`,
};

export const EMAILJS_CONFIG = {
  publicKey: 'A7iaX_YSs2Quq69qs',
  serviceId: 'service_6voh64j',
  templateId: 'template_vsnc5to',
};

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/nagaraj-2007',
    id: 'github',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nagaraj-cloud',
    id: 'linkedin',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/heartless_naga?igsh=bzY4eno0cDN2YTdj',
    id: 'instagram',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const FALLBACK_SKILLS = [
  {
    category: 'Languages',
    skills: ['Dart', 'C++', 'JavaScript', 'HTML & CSS'],
  },
  {
    category: 'Frameworks & APIs',
    skills: ['Flutter', 'Firebase', 'Google Sheets API', 'REST APIs'],
  },
  {
    category: 'Tools & Cloud Focus',
    skills: ['Git & GitHub', 'VS Code', 'Cloud Architecture'],
  },
];

export const FALLBACK_PROJECTS = [
  {
    title: 'Math Quiz App',
    description:
      'Interactive Flutter quiz platform with dedicated Teacher question authoring and Student quiz modes backed by Google Sheets.',
    stack: ['Flutter', 'Dart', 'Google Sheets'],
    image: 'assert/3.png',
    live: '',
    code: 'https://github.com/nagaraj-2007',
  },
  {
    title: 'Physics Quiz Platform',
    description:
      'Educational quiz app structured around scalable state management and Firebase integration for physics problem sets.',
    stack: ['Flutter', 'Firebase', 'Dart'],
    image: '',
    live: '',
    code: 'https://github.com/nagaraj-2007',
  },
  {
    title: 'Tic Tac Toe Mobile',
    description:
      'Clean two-player Flutter game with turn indicators, win/draw state detection, and instant board reset.',
    stack: ['Flutter', 'Dart'],
    image: 'assert/2.jpg',
    live: '',
    code: 'https://github.com/nagaraj-2007',
  },
  {
    title: 'Smart Calculator UI',
    description:
      'Minimal dark-mode mobile calculator built in Flutter with responsive layout and clear arithmetic feedback.',
    stack: ['Flutter', 'Dart'],
    image: 'assert/aa.jpg',
    live: '',
    code: 'https://github.com/nagaraj-2007',
  },
];

export const FALLBACK_JOURNEY = [
  {
    year: '2023',
    title: 'Started Coding & Problem Solving',
    text: 'Built programming fundamentals in C++, JavaScript, and logic-driven problem solving.',
  },
  {
    year: '2024',
    title: 'Flutter Apps & Google Sheets APIs',
    text: 'Developed cross-platform mobile apps in Flutter and integrated Google Sheets APIs for dynamic content sync.',
  },
  {
    year: '2024–2025',
    title: 'Quiz App Architectures',
    text: 'Designed scalable quiz workflows with structured state management and Firebase integration.',
  },
  {
    year: '2025–2027',
    title: 'Cloud Architecture (Learning)',
    text: 'Expanding into cloud infrastructure, microservices, and distributed system design.',
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'flutter', label: 'Flutter' },
  { id: 'firebase', label: 'Firebase' },
  { id: 'sheets', label: 'APIs & Sheets' },
];

/**
 * Allows only http/https URLs or relative workspace asset paths.
 */
export function safeUrl(raw) {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|assert\/|\.\/)/i.test(trimmed)) {
    return trimmed;
  }
  return '';
}

export async function fetchSheetData(url, signal) {
  try {
    const res = await fetch(url, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
