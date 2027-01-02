/**
 * Farhan Ullah — portfolio data.
 * Edit here and the whole site follows. No CNIC, date of birth or home
 * address belongs in this file: this repo is public.
 * Based on the theme-changing portfolio template by Sushmita Dasari
 * (github.com/Sushmitadasari/theme_changing_portfolio), adapted for Farhan.
 */

import { portrait, logo_runera, logo_catCafe, logo_cafeLido, logo_carthage, logo_newtechniFlat, logo_newtechniMetallic, certDae, certDit, certSsc, certNavttc, certAmazone, certSports, thumbRoadToPro, thumbInsaneComeback, thumb1v5Clutch } from './assets';

export const profile = {
  fullName: 'Farhan Ullah',
  name: 'Farhan Ullah',
  first: 'Farhan',
  email: 'fk402273@gmail.com',
  phone: '03149394255',
  location: 'Mardan, Pakistan',
  timezone: 'Asia/Karachi',
  links: {
    linkedin: 'https://www.linkedin.com/in/farhan-ullah-2aa163177',
    github: 'https://github.com/farhanulah',
    portfolio: 'https://farhan-ullah-portfolio.vercel.app',
  },
  resume: '#download-cv',
  portrait: {
    src: portrait,
    srcSet: '',
    width: 768,
    height: 996,
    alt: 'Portrait of Farhan Ullah',
  },
  /** Rotating hero designations. */
  roles: ['Graphic Designer', 'Computer Operator', 'Data Entry Specialist', 'Video Editor'],
  availability: 'Open to opportunities',
  interests: ['Logo Design', 'Social Media Design', 'Video Editing', 'Data & Operations'],
};

export const stats = [
  { value: 3, decimals: 0, suffix: ' yrs', label: 'Graphic design, TechGeeks' },
  { value: 2, decimals: 0, suffix: ' yrs', label: 'Storekeeper, SAP ERP Lahore' },
  { value: 41, decimals: 0, suffix: ' WPM', label: 'Typing speed, English & Urdu' },
  { value: 4, decimals: 0, suffix: '', label: 'Sample logo concepts below' },
];

export const education = [
  {
    school: 'Ansi Degree College, Mardan',
    place: 'Mardan',
    degree: 'DAE, Civil Engineering',
    period: '2018 — 2020',
    score: 'Grade B',
  },
  {
    school: 'GTVC (Boys), Mardan',
    place: 'Mardan',
    degree: 'Diploma in Information Technology (DIT)',
    period: '2018 — 2019',
    score: 'Grade A',
  },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'design',
    index: '01',
    title: 'Graphic Design',
    blurb: 'Logos, social media posts and thumbnails that get noticed.',
    skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Logo Design', 'Social Media Posts', 'YouTube Thumbnails'],
  },
  {
    id: 'video',
    index: '02',
    title: 'Video Editing',
    blurb: 'Short-form reels and edits with clean cuts and captions.',
    skills: ['CapCut', 'Reels Editing', 'Captions', 'Motion Text'],
  },
  {
    id: 'office',
    index: '03',
    title: 'Office & Data',
    blurb: 'Fast, accurate data entry and day-to-day computer operations.',
    skills: ['MS Office', 'MS Excel', 'Data Entry', 'Typing 41 WPM', 'InPage Urdu'],
  },
  {
    id: 'inventory',
    index: '04',
    title: 'Inventory & Store',
    blurb: 'Two years keeping store records straight in SAP ERP.',
    skills: ['SAP ERP', 'Storekeeping', 'Inventory Records', 'Stock Control'],
  },
  {
    id: 'languages',
    index: '05',
    title: 'Languages',
    blurb: 'Pashto at home, Urdu everywhere, English for work.',
    skills: ['Pashto', 'Urdu', 'English'],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Tools',
    blurb: 'The everyday toolkit, ready to go.',
    skills: ['Photoshop', 'Illustrator', 'CapCut', 'Excel', 'GitHub'],
  },
];

export const fundamentals = ['Logo Design', 'Brand Identity', 'Data Accuracy', 'Inventory Control', 'Fast Turnaround'];

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  image?: string;
  images?: string[];
  imageCover?: boolean;
  motif: 'scan' | 'flow' | 'tenants';
};

const logoProject = (
  id: string,
  index: string,
  title: string,
  kind: string,
  summary: string,
  image: string,
): Project => ({
  id,
  index,
  title,
  year: '2026',
  kind,
  summary,
  stack: ['Adobe Illustrator', 'Adobe Photoshop', 'Logo Design'],
  contribution: [
    'Designed a free sample logo concept to show the business a fresh identity direction.',
    'Delivered as a clean presentation board the owner can judge at a glance.',
  ],
  features: ['Sample concept', 'Presentation board', 'Vector-ready direction'],
  metrics: [
    { value: '1', label: 'Logo concept' },
    { value: '2026', label: 'Designed' },
  ],
  image,
  motif: 'scan',
});

const thumbnailProject = (
  id: string,
  index: string,
  title: string,
  summary: string,
  image: string,
): Project => ({
  id,
  index,
  title,
  year: '2027',
  kind: 'Gaming Thumbnail · Concept',
  summary,
  stack: ['Adobe Photoshop', 'YouTube Thumbnails', 'Gaming Design'],
  contribution: [
    'Concept sample thumbnail created to show gaming and esports thumbnail style — not client work.',
    'Bold readable type, strong contrast and a clear focal point sized for YouTube at 1280x720.',
  ],
  features: ['Concept sample', '1280x720 YouTube size', 'Bold gaming typography'],
  metrics: [
    { value: 'Concept', label: 'Sample work' },
    { value: '2027', label: 'Designed' },
  ],
  image,
  imageCover: true,
  motif: 'flow',
});

export const projects: Project[] = [
  {
    id: 'new-techni-test-logo',
    index: '01',
    title: 'New Techni Test — Logo Design',
    year: '2026',
    kind: 'Logo Design · Agency',
    summary:
      'Logo designed for New Techni Test & Technical Training Center, Mardan — a gear badge with crossed tools, in flat blue and metallic 3D versions.',
    stack: ['Adobe Illustrator', 'Adobe Photoshop', 'Logo Design'],
    contribution: [
      'Designed the agency logo: a gear ring with hammer, wrench and screwdriver for the technical training identity.',
      'Delivered two versions — a clean flat blue mark for print and documents, and a metallic 3D version for display use.',
    ],
    features: ['Flat blue version', 'Metallic 3D version', 'Gear + tools badge'],
    metrics: [
      { value: '2', label: 'Logo versions' },
      { value: '2026', label: 'Designed' },
    ],
    image: logo_newtechniFlat,
    images: [logo_newtechniFlat, logo_newtechniMetallic],
    motif: 'scan',
  },
  logoProject(
    'runera-uk',
    '02',
    'Runera UK — Logo Concept',
    'Logo Design · Sample',
    'A sample logo concept for Runera UK, a cleaning-team scheduling and job-management service.',
    logo_runera,
  ),
  logoProject(
    'cat-cafe-london',
    '03',
    'Cat Cafe London — Logo Concept',
    'Logo Design · Sample',
    'A friendly sample logo concept for a London cat cafe.',
    logo_catCafe,
  ),
  logoProject(
    'cafe-lido',
    '04',
    'Cafe Lido — Logo Concept',
    'Logo Design · Sample',
    'A sample logo concept for Cafe Lido with a relaxed, classic feel.',
    logo_cafeLido,
  ),
  logoProject(
    'carthage-lounge',
    '05',
    'Carthage Lounge — Logo Concept',
    'Logo Design · Sample',
    'A sample logo concept for Carthage Lounge, Cricklewood, London.',
    logo_carthage,
  ),
  thumbnailProject(
    'road-to-pro-thumbnail',
    '06',
    'Road to Pro — Gaming Thumbnail Concept',
    'Concept sample gaming thumbnail: Road to Pro ranked grind theme with bold type and arena energy.',
    thumbRoadToPro,
  ),
  thumbnailProject(
    'insane-comeback-thumbnail',
    '07',
    'Insane Comeback — Gaming Thumbnail Concept',
    'Concept sample gaming thumbnail: Insane Comeback theme built for a high-energy esports moment.',
    thumbInsaneComeback,
  ),
  thumbnailProject(
    '1v5-clutch-thumbnail',
    '08',
    '1v5 Clutch — Gaming Thumbnail Concept',
    'Concept sample gaming thumbnail: 1v5 Clutch theme with dramatic contrast and readable headline.',
    thumb1v5Clutch,
  ),
  {
    id: 'goggles-store',
    index: '09',
    title: 'Farhan Goggles Store',
    year: '2026',
    kind: 'Web Store · Live',
    summary:
      'A live online goggles store with a black-and-gold design, product catalogue and owner login.',
    stack: ['Web Design', 'Photoshop', 'CapCut'],
    contribution: [
      'Built and launched a complete online store, from product photos to the live site.',
      'Keeps the catalogue updated and the store running day to day.',
    ],
    features: ['Live store', 'Product catalogue', 'Owner login'],
    metrics: [
      { value: 'Live', label: 'farhan-goggles-store.vercel.app' },
      { value: '2026', label: 'Launched' },
    ],
    github: 'https://github.com/farhanulah/farhan-goggles-store',
    live: 'https://farhan-goggles-store.vercel.app',
    motif: 'flow',
  },
  {
    id: 'visa-agency-suite',
    index: '10',
    title: 'Visa Agency Suite',
    year: '2026',
    kind: 'Desktop Software · Office',
    summary:
      'Desktop software for a visa agency office: candidate records, accounts and automatic backups.',
    stack: ['MS Office', 'Data Entry', 'Computer Operations'],
    contribution: [
      'Designed the workflow around real office use: candidate files, accounts and safe backups.',
      'Used daily at the agency where Farhan works as Computer Operator.',
    ],
    features: ['Candidate records', 'Accounts', 'Auto backup'],
    metrics: [
      { value: 'v3', label: 'Current version' },
      { value: 'Daily', label: 'In office use' },
    ],
    motif: 'tenants',
  },
];

export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };

export const timeline: TimelineItem[] = [
  {
    period: '2025 — Present',
    title: 'Computer Operator',
    org: 'New Techni Test & Technical Training Center',
    place: 'Mardan',
    kind: 'Work',
    points: [
      'Day-to-day computer operations for a visa and technical training agency.',
      'Candidate records, documentation and office data handling.',
    ],
  },
  {
    period: '2022 — 2024',
    title: 'Storekeeper (SAP ERP)',
    org: 'Habibi / Salt\u2019n Pepper',
    place: 'Lahore',
    kind: 'Work',
    points: [
      'Two years of storekeeping with inventory records maintained in SAP ERP.',
      'Stock receiving, issuing and record accuracy.',
    ],
  },
  {
    period: '2018 — 2021',
    title: 'Graphic Designer',
    org: 'TechGeeks',
    kind: 'Work',
    points: [
      'Three years designing for clients: logos, social media posts and marketing material.',
      'Worked on Fiverr and Upwork projects with the team.',
    ],
  },
  {
    period: '2018 — 2020',
    title: 'DAE, Civil Engineering',
    org: 'Ansi Degree College',
    place: 'Mardan',
    kind: 'Education',
    points: ['Diploma of Associate Engineering, KP Board of Technical Education Peshawar.'],
  },
  {
    period: '2018 — 2019',
    title: 'Diploma in Information Technology',
    org: 'GTVC (Boys)',
    place: 'Mardan',
    kind: 'Education',
    points: ['One-year DIT, Grade A.'],
  },
];

export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };

export const recognitions: Recognition[] = [
  {
    title: 'Graphic Designer & Data Entry Specialist',
    org: 'Fiverr — FixLancer',
    kind: 'Freelance',
    detail: 'Logo design, social media posts, thumbnails and data entry gigs for international clients.',
  },
  {
    title: 'Typing 41 WPM',
    org: 'English & Urdu / InPage',
    kind: 'Skill',
    detail: 'Fast, accurate typing for data entry and documentation work.',
  },
  {
    title: 'SAP ERP Storekeeping',
    org: 'Lahore, 2022 — 2024',
    kind: 'Experience',
    detail: 'Two years of inventory and store records in SAP.',
  },
];

export type Certification = { issuer: string; name: string; image: string };

export const certifications: Certification[] = [
  { issuer: 'KP BTE Peshawar', name: 'DAE Civil Engineering (2020)', image: certDae },
  { issuer: 'KP BTE Peshawar', name: 'Diploma in Information Technology (2019)', image: certDit },
  { issuer: 'BISE Mardan', name: 'Secondary School Certificate (2017)', image: certSsc },
  { issuer: 'NAVTTC', name: 'NAVTTC Certificate', image: certNavttc },
  { issuer: 'Amazone Computer Institute', name: 'Computer Certificate', image: certAmazone },
  { issuer: 'Ansi Degree College', name: 'Sports Certificate', image: certSports },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Which projects use a given skill — used by the Expertise section. */
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase();
  return projects
    .filter((p) => p.stack.some((t) => t.toLowerCase().includes(s) || s.includes(t.toLowerCase())))
    .map((p) => p.title);
}
