export interface AgendaSession {
  id: number;
  name: string;
  role: string;
  topic: string;
  date: string; // YYYY-MM-DD
  image?: string | null;
}

// Cleaned from Winter Internship · 2026 (1).xlsx (Sheet1) — 22 sessions
// Topics normalized where sheet had "." or empty
export const AGENDA_SESSIONS: AgendaSession[] = [
  {
    id: 1,
    name: 'Dr Lalit Gupta',
    role: 'The Cyber Doctor · President, Cyber Security Council for India | CERT-In Founding Contributor',
    topic: 'Opening Note — Winter Internship 2026',
    date: '2026-12-10',
    image: '/agenda-speakers/dr-lalit-gupta.png',
  },
  {
    id: 2,
    name: 'Vikas Goyal',
    role: 'Strategic Leadership | Driving Efficiency & Outcome-Oriented Teams',
    topic: 'Strategic Leadership & Team Excellence',
    date: '2026-12-11',
    image: '/agenda-speakers/vikas-goyal.jpeg',
  },
  {
    id: 3,
    name: 'Maj Rakesh Sharma, Shaurya Chakra (Kargil War Veteran)',
    role: 'Soldier & Social Entrepreneur · Founder, Tiger Estate',
    topic: 'The Invisible Battlefield: From Kargil to Cyber Warfare',
    date: '2026-12-12',
    image: null,
  },
  {
    id: 4,
    name: 'Dr Priyanka Sunder PD',
    role: 'Information Security Leader at Vertelo',
    topic: 'Cybersecurity Governance & Digital Protection',
    date: '2026-12-12',
    image: '/agenda-speakers/dr-priyanka-sunder-pd.png',
  },
  {
    id: 5,
    name: 'Saad Sarraj',
    role: 'OSINT Educator · Open-Source Intelligence Investigations',
    topic: 'OSINT Mastery: Investigating People & Companies with Open Sources',
    date: '2026-12-13',
    image: null,
  },
  {
    id: 6,
    name: 'Sathvika Naskantia',
    role: 'Founder @ Cyntrex Cyber Technologies · Ethical Hacking & Speaker',
    topic: 'DPDP Act 2023 & Data Protection Essentials',
    date: '2026-12-14',
    image: '/agenda-speakers/sathvika-naskantia.png',
  },
  {
    id: 7,
    name: 'Sathiyaseelan Shanmugam',
    role: 'Principal Consultant, National Cyber Security Research Council',
    topic: 'Beyond the Firewall — Building the Next Generation of Cyber Defenders',
    date: '2026-12-15',
    image: '/agenda-speakers/sathiyaseelan-shanmugam.jpeg',
  },
  {
    id: 8,
    name: 'Adv. Sandra Maria Robin, LLM, AISO',
    role: 'Advocate Kerala High Court · Data Privacy Lawyer & AI Security Officer',
    topic: 'Data Privacy & AI Governance',
    date: '2026-12-16',
    image: '/agenda-speakers/adv-sandra-maria-robin.png',
  },
  {
    id: 9,
    name: 'Lavanya Kanagaraj, CISSP',
    role: 'Cyber Security & IAM Expert · PwC · AI Educator & Global Speaker',
    topic: 'Cybersecurity & AI: Building Digital Trust',
    date: '2026-12-17',
    image: '/agenda-speakers/lavanya-kanagaraj.jpeg',
  },
  {
    id: 10,
    name: 'Belma Ohranovic',
    role: 'Technical Account Manager at Qualys · ex-CSO/CISO · Women4Cyber Bosnia',
    topic: 'Proactive Cyber Risk Management in Post-Mythos Era',
    date: '2026-12-18',
    image: '/agenda-speakers/belma-ohranovic.jpeg',
  },
  {
    id: 11,
    name: 'Anand Kumar',
    role: 'Bihar DSP · Policing Perspective on Cyber Security',
    topic: 'Cyber Security — Perspective from Policing',
    date: '2026-12-19',
    image: '/speakers/anand-kumar.webp',
  },
  {
    id: 12,
    name: 'Drishyaa Duggal',
    role: '13× TEDx Speaker · AI & Cyberpsychology Evangelist · Speaker at UN & ICCC',
    topic: 'AI Psychology & Cyberpsychology: The Human Layer',
    date: '2026-12-20',
    image: null,
  },
  {
    id: 13,
    name: 'Antila A. Qela',
    role: 'EY Technology Risk & Assurance · Cybersecurity Woman of the World 2026',
    topic: 'From Controls to Confidence',
    date: '2026-12-21',
    image: '/agenda-speakers/antila-a-qela.jpeg',
  },
  {
    id: 14,
    name: 'Ashwini Siddhi',
    role: 'Co-Founder & CEO, Securacy.AI · OWASP Global Board of Director',
    topic: 'Fireside Chat: Open Q&A on Cybersecurity, Leadership & Entrepreneurship',
    date: '2026-12-22',
    image: '/agenda-speakers/ashwini-siddhi.png',
  },
  {
    id: 15,
    name: 'Lt Cdr Tanu Shree',
    role: 'Indian Navy | International Business Management | IIM Indore | Global leader with extensive experience in high stake projects and complex operations',
    topic: '(UAVs) surveillance, airlift, and defense',
    date: '2026-12-24',
    image: '/agenda-speakers/lt-cdr-tanu-shree.jpeg',
  },
  {
    id: 16,
    name: 'Tasneem Kanchwala',
    role: 'Driving Innovation @ Airport360 & CyberSec India Expo',
    topic: "India's Cybersecurity Boom & The Future of Digital Talent",
    date: '2026-12-26',
    image: '/agenda-speakers/tasneem-kanchwala.png',
  },
  {
    id: 17,
    name: 'Divya K',
    role: 'Independent Director (Q) · CISSP, PMP · National Cyber Security Scholar',
    topic: 'Cybersecurity Leadership in the Age of AI',
    date: '2026-12-27',
    image: '/agenda-speakers/divya-k.png',
  },
  {
    id: 18,
    name: 'Ritvik Srivastava',
    role: 'Indian Police Service, Dhanbad, Jharkhand',
    topic: 'APK & Malware-Based Frauds — Investigation Playbook',
    date: '2026-12-28',
    image: '/agenda-speakers/ritvik-srivastava.jpeg',
  },
  {
    id: 19,
    name: 'Nanak Singh Khurana',
    role: 'Speaker | Cyber Security | VAPT | Bug Bounty | CVE-2026-3449 | Intigriti Top 30(#27) June 2026 | BITSian',
    topic: 'Shift Left: A Modern Approach to Software Development',
    date: '2027-01-01',
    image: '/agenda-speakers/nanak-singh-khurana.jpeg',
  },
  {
    id: 20,
    name: 'Ichha Yadav',
    role: 'Senior Scientist | Incharge District Mobile Forensic Science Unit | CID | Forensic Science Laboratory | Central Forensic Science Laboratory',
    topic: 'Crime scene management/investigation would be ideal',
    date: '2027-01-03',
    image: '/agenda-speakers/ichha-yadav.jpeg',
  },
  {
    id: 21,
    name: 'Inda Kreso',
    role: 'PhD Criminal Justice & Security Studies · ICS/OT & UAV Cybersecurity · Founder of CETS',
    topic: 'Dual-Use Emerging Tech: Civilian & Military Cybersecurity Implications',
    date: '2027-01-09',
    image: '/agenda-speakers/inda-kreso.png',
  },
  {
    id: 22,
    name: 'Deepak Saini',
    role: 'AI-Powered Bug Bounty Hunter · Ethical Hacker & Security Researcher',
    topic: 'Penetration Testing & AI Bug Hunting',
    date: '2027-01-12',
    image: '/agenda-speakers/deepak-saini.jpeg',
  },
];

export function formatSessionDate(dateStr: string): string {
  // Force IST-like rendering without timezone shift — parse as local date
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getDayType(dateStr: string): 'WEEKDAY' | 'WEEKEND' {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay();
  return day === 0 || day === 6 ? 'WEEKEND' : 'WEEKDAY';
}
