export type AccentTone = 'sage' | 'pink' | 'blue';

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  category: 'marketing' | 'community';
  tone: AccentTone;
  logoUrl?: string;
  logoAlt?: string;
  highlights: string[];
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  tone: AccentTone;
  highlight: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  tone: AccentTone;
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  deliverables: string[];
  tools: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  tone: AccentTone;
  detail: string;
}

export const ASSETS = {
  headshot: '/assets/aistudio/Screenshot_2026-11-30_at_11.09.29_PM_8addaeaa.png',
  huddleUpMomsLogo: '/assets/aistudio/12bf5d_fc279e2e6ee54854a49163a47df5929e_mv2__1__1c598a04.png',
  tacoEventPhoto: '/assets/aistudio/Screenshot_2026-11-30_at_11.12.06_PM_aab725d8.png',
  agaKhanFoundationLogo: '/assets/aistudio/Akf-title_logo_4fd61879.png',
  makeAWishPhoto: '/assets/aistudio/1776916864204_4002725c.jpeg',
};

export const PROFILE = {
  firstName: 'Aleena',
  lastName: 'Virani',
  name: 'Aleena Virani',
  intro:
    "I'm a Marketing Management student at Virginia Tech concentrating in Digital Marketing Strategies. I love turning ideas into campaigns, community events, and designs that actually bring people together.",
  aboutStory:
    "I study in Virginia Tech's Pamplin College of Business and Honors College, where I balance business analytics with creative campaign work. Outside of class, you'll usually find me designing graphics in Canva, running live event cues for Make-A-Wish, or helping organize local community events.",
  phone: '732-397-1363',
  phoneHref: 'tel:+17323971363',
  email: 'aleenavirani3@gmail.com',
  emailHref: 'mailto:aleenavirani3@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/aleenavirani3/',
  linkedinHandle: 'linkedin.com/in/aleenavirani3',
  resumePdfUrl: '/assets/aistudio/Aleena-Virani-Resume.docx_3345caaa.pdf',
  resumeDownloadName: 'Aleena-Virani-Resume.pdf',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'huddle-up-moms',
    organization: 'Huddle Up Moms',
    role: 'Marketing Intern',
    location: 'Roanoke, VA',
    period: 'Dec 2025 – Aug 2026',
    category: 'marketing',
    tone: 'pink',
    logoUrl: ASSETS.huddleUpMomsLogo,
    logoAlt: 'Huddle Up Moms logo',
    highlights: [
      'Worked with a 4-person team to plan and run an annual community festival with ~1,000 attendees, 50 vendors and performers, and $10,000 raised for the nonprofit.',
      'Designed 30+ promotional assets in Canva for festival vendors, sponsors, and performers.',
    ],
  },
  {
    id: 'akysb-rep',
    organization: 'Aga Khan Youth & Sports Board',
    role: 'Regional Representative',
    location: 'Edison, NJ',
    period: 'Dec 2024 – Feb 2026',
    category: 'marketing',
    tone: 'sage',
    logoUrl: ASSETS.agaKhanFoundationLogo,
    logoAlt: 'Aga Khan Foundation emblem',
    highlights: [
      'Led marketing and event planning for regional sports tournaments, career workshops, and social events.',
      'Created a tiered engagement strategy that grew attendance from 35 to 150 people (a 330% jump in participation).',
      'Handled vendor, speaker, and venue logistics and coordinated with regional leadership.',
    ],
  },
  {
    id: 'akysb-volunteer',
    organization: 'Aga Khan Youth & Sports Board',
    role: 'General Volunteer',
    location: 'Edison, NJ',
    period: 'Jul 2021 – Dec 2024',
    category: 'community',
    tone: 'blue',
    logoUrl: ASSETS.agaKhanFoundationLogo,
    logoAlt: 'Aga Khan Foundation emblem',
    highlights: [
      'Planned community programs tailored for youth and senior citizens.',
      'Ran logistics for mental health workshops (30 attendees) and organized free health checkups for 50+ seniors.',
    ],
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'vt-wishmakers',
    organization: 'VT Wishmakers',
    role: 'Mr. Wish Fundraiser',
    period: 'Sep 2025 – Present',
    tone: 'pink',
    highlight:
      'Recruited participants, edited the event script, and ran lighting, sound, and cues for the live Make-A-Wish show.',
  },
  {
    id: 'vt-sales-club',
    organization: 'Virginia Tech Sales Club',
    role: 'Member',
    period: 'Aug 2026 – Present',
    tone: 'blue',
    highlight:
      'Building real-world sales communication and client conversation skills through club workshops.',
  },
  {
    id: 'innovate-mentor',
    organization: 'Innovate Living-Learning Program',
    role: 'Buddy Program Mentor',
    period: 'May 2026 – Aug 2026',
    tone: 'sage',
    highlight:
      'Mentored incoming Virginia Tech students over the summer on academics, campus resources, and adjusting to college.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'huddle-up-festival',
    title: 'Huddle Up Moms Community Festival',
    subtitle: 'Marketing & Event Operations · Roanoke, VA',
    tone: 'pink',
    summary:
      'Helped plan and promote our annual nonprofit festival—coordinating 50 vendors and performers while creating 30+ Canva graphics for sponsors and attendees.',
    imageUrl: ASSETS.tacoEventPhoto,
    imageAlt: 'Vendor booth and community attendees at the Huddle Up Moms festival',
    imageFit: 'cover',
    deliverables: [
      'Designed 30+ promotional graphics in Canva for vendors, sponsors, and performers',
      'Collaborated with a 4-person team to coordinate 50 booths and ~1,000 guests',
      'Helped raise $10,000 to support Huddle Up Moms community programs',
    ],
    tools: ['Canva', 'Campaign Design', 'Event Logistics'],
  },
  {
    id: 'vt-wishmakers-show',
    title: 'Mr. Wish 2026 — VT Wishmakers',
    subtitle: 'Live Show Production · Make-A-Wish Foundation',
    tone: 'blue',
    summary:
      'Recruited contestants and ran behind-the-scenes production for our annual charity showcase—editing the script and calling lighting, sound, and stage cues.',
    imageUrl: ASSETS.makeAWishPhoto,
    imageAlt: 'Contestants and organizers on stage at Mr. Wish 2026 benefiting Make-A-Wish',
    imageFit: 'cover',
    deliverables: [
      'Recruited and managed contestants for VT Wishmakers’ annual fundraiser',
      'Edited the live show script and organized the full run-of-show schedule',
      'Coordinated stage lighting, sound, and program cues throughout the event',
    ],
    tools: ['Live Production', 'Script Editing', 'Participant Management'],
  },
  {
    id: 'akf-growth',
    title: 'Aga Khan Youth & Sports Board',
    subtitle: 'Regional Outreach & Community Programs · Edison, NJ',
    tone: 'sage',
    summary:
      'Grew regional event turnout from 35 to 150 participants through tiered engagement, and ran mental health workshops and senior health checkups.',
    imageUrl: ASSETS.agaKhanFoundationLogo,
    imageAlt: 'Aga Khan Foundation logo',
    imageFit: 'contain',
    deliverables: [
      'Built a tiered engagement strategy that increased participation by 330%',
      'Planned regional sports tournaments, career workshops, and social events',
      'Organized mental health workshops (30 guests) and senior checkups (50+ seniors)',
    ],
    tools: ['Outreach Strategy', 'Vendor & Venue Logistics', 'Community Programming'],
  },
];

export const EDUCATION = {
  university: 'Virginia Tech',
  college: 'Pamplin College of Business · Honors College',
  degree: 'B.S. in Business, Marketing Management',
  concentration: 'Digital Marketing Strategies',
  graduation: 'May 2029',
  gpa: '3.65',
  honors: 'Dean’s List (Fall 2025, Spring 2026)',
  cohort: 'Innovate Living-Learning Program (Aug 2025 – Present)',
  coursework: [
    'Business Analytics & Intelligence',
    'Business Calculus',
    'Principles of Economics',
    'Principles of Accounting',
  ],
};

export const SKILLS: SkillItem[] = [
  {
    id: 'excel',
    name: 'Microsoft Excel',
    tone: 'sage',
    detail: 'PivotTables, XLOOKUP & Treemap Charts for analyzing business and campaign data.',
  },
  {
    id: 'canva',
    name: 'Canva',
    tone: 'pink',
    detail: 'Designed 30+ promotional flyers, sponsor spotlights, and social assets.',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    tone: 'blue',
    detail: 'Photo editing, color polish, and layered promotional visuals.',
  },
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    tone: 'sage',
    detail: 'Quick-turnaround graphics and clean layouts for campus and community events.',
  },
  {
    id: 'project-management',
    name: 'Project Management',
    tone: 'pink',
    detail: 'Keeping vendors, speakers, scripts, and event timelines on track.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const TONE_STYLES: Record<
  AccentTone,
  {
    tintBg: string;
    softBg: string;
    border: string;
    ink: string;
    solid: string;
    swatch: string;
  }
> = {
  sage: {
    tintBg: 'bg-[#EEF5F0]',
    softBg: 'bg-[#D3E5D8]',
    border: 'border-[#A8C6B0]',
    ink: 'text-[#233E2B]',
    solid: 'bg-[#466E51]',
    swatch: '#578263',
  },
  pink: {
    tintBg: 'bg-[#FDF0F3]',
    softBg: 'bg-[#F6D6DD]',
    border: 'border-[#E2AEBA]',
    ink: 'text-[#662634]',
    solid: 'bg-[#BD687A]',
    swatch: '#C97587',
  },
  blue: {
    tintBg: 'bg-[#EDF5FA]',
    softBg: 'bg-[#D2E4F1]',
    border: 'border-[#A7C6DC]',
    ink: 'text-[#1F4561]',
    solid: 'bg-[#4E80A3]',
    swatch: '#588BB0',
  },
};
