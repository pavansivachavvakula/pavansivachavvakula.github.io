export type LabProjectStatus = 'In Progress' | 'Coming Soon';

export interface ProfileData {
  name: string;
  shortHandle: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  statusBadge: string;
  summary: string;
  focusAreas: readonly string[];
}

export interface FocusTrack {
  id: string;
  title: string;
  tag: string;
  accent: 'sky' | 'indigo';
  description: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  accent: 'sky' | 'indigo' | 'emerald';
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  certNo?: string;
  verifyUrl?: string;
  hasVerifyPlaceholder?: boolean;
}

export interface LabProject {
  id: string;
  pipelineId: string;
  title: string;
  domain: string;
  status: LabProjectStatus;
  summary: string;
  plannedStack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  statusOrGrade: string;
  score?: string;
  current?: boolean;
}

export interface AiPromptPreset {
  id: string;
  command: string;
  label: string;
  response: string;
}

export interface PortfolioData {
  profile: ProfileData;
  focusTracks: FocusTrack[];
  skillCategories: SkillCategory[];
  certifications: CertificationItem[];
  labProjects: LabProject[];
  education: EducationItem[];
  aiPresets: AiPromptPreset[];
}

const profile: ProfileData = {
  name: 'Chavvakula Pavan Siva Satya Sai',
  shortHandle: 'pavan.cloud',
  location: 'Phagwara, Punjab',
  email: 'pavansivachavvkula@gmail.com',
  github: 'https://github.com/pavansivachavvakula',
  linkedin: 'https://www.linkedin.com/in/pavansivasatyasai',
  statusBadge: "Exploring Cloud & AI • LPU '29",
  summary:
    'Second-year B.Tech Computer Science and Technology student at Lovely Professional University (expected 2029) with a foundation in Python, C, C++, web fundamentals (HTML, CSS, JavaScript), and databases (PostgreSQL, MySQL, MongoDB). Eager to apply problem-solving skills and build practical experience through internships and collaborative software projects.',
  focusAreas: ['Cloud Computing', 'Artificial Intelligence'],
};

const focusTracks: FocusTrack[] = [
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    tag: 'INFRASTRUCTURE & DATA',
    accent: 'sky',
    description:
      'Learning cloud infrastructure, Linux environments, and reliable data storage.',
    highlights: [
      'OS fluency: Linux, Windows, macOS',
      'Databases: PostgreSQL, MySQL, MongoDB',
      'Version control: Git & GitHub',
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    tag: 'PYTHON & PROBLEM SOLVING',
    accent: 'indigo',
    description:
      'Applying Python, C, C++, and security fundamentals toward practical AI builds.',
    highlights: [
      'Python Fundamentals (Part 1 & 2)',
      '150-hour Computer Programming track',
      'Cybersecurity foundations (Cisco)',
    ],
  },
];

const skillCategories: SkillCategory[] = [
  {
    id: 'programming-web',
    category: 'Programming & Web',
    accent: 'sky',
    items: ['Python', 'C', 'C++', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'databases',
    category: 'Databases',
    accent: 'indigo',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'operating-systems',
    category: 'Operating Systems',
    accent: 'emerald',
    items: ['Windows', 'Linux', 'macOS'],
  },
  {
    id: 'developer-tools',
    category: 'Developer Tools',
    accent: 'sky',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'spoken-languages',
    category: 'Spoken Languages',
    accent: 'indigo',
    items: ['Telugu (Native)', 'English', 'Hindi'],
  },
];

const certifications: CertificationItem[] = [
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'August 21, 2026',
    description:
      'Covered online safety, common cyber threats, attacks, vulnerabilities, and organizational defense basics.',
  },
  {
    id: 'infosys-python-2',
    title: 'Programming Fundamentals using Python – Part 2',
    issuer: 'Infosys Springboard',
    date: 'August 20, 2026',
    description:
      'Python programming fundamentals covering structured logic, data handling, and problem solving.',
    hasVerifyPlaceholder: true,
    verifyUrl: '',
  },
  {
    id: 'infosys-python-1',
    title: 'Programming Fundamentals using Python – Part 1',
    issuer: 'Infosys Springboard',
    date: 'August 20, 2026',
    description:
      'Core Python syntax, control flow, functions, and programming foundations.',
    hasVerifyPlaceholder: true,
    verifyUrl: '',
  },
  {
    id: 'iamneo-cp-150',
    title: 'Computer Programming (150 Hours)',
    issuer: 'Neo Colab / iamneo & Lovely Professional University',
    date: 'May 21, 2026',
    description:
      '150-hour structured computer programming curriculum completed at Lovely Professional University.',
    certNo: '13AH0BI1ce6Cf2Dg3Bh1',
  },
];

const labProjects: LabProject[] = [
  {
    id: 'cloud-resource-monitor',
    pipelineId: 'LAB-01',
    title: 'Cloud System Metrics Monitor',
    domain: 'Cloud Computing',
    status: 'In Progress',
    summary:
      'Python and Linux service logging CPU/memory telemetry into PostgreSQL with a clean web dashboard.',
    plannedStack: ['Python', 'Linux', 'PostgreSQL', 'JavaScript'],
  },
  {
    id: 'ai-study-assistant',
    pipelineId: 'LAB-02',
    title: 'AI Course Notes Search',
    domain: 'Artificial Intelligence',
    status: 'Coming Soon',
    summary:
      'Lightweight Python + MongoDB tool to index study notes and answer structured queries quickly.',
    plannedStack: ['Python', 'MongoDB', 'HTML', 'CSS'],
  },
  {
    id: 'cloud-auth-api',
    pipelineId: 'LAB-03',
    title: 'Cloud API & Auth Starter',
    domain: 'Cloud & Security',
    status: 'Coming Soon',
    summary:
      'REST backend starter pairing MySQL persistence with input validation and security basics.',
    plannedStack: ['Python', 'JavaScript', 'MySQL', 'Git'],
  },
];

const education: EducationItem[] = [
  {
    id: 'lpu-btech',
    institution: 'Lovely Professional University (LPU), Phagwara, Punjab',
    degree: 'B.Tech in Computer Science and Technology',
    period: '2025 – 2029 Expected',
    statusOrGrade: '2nd Year / 3rd Semester',
    current: true,
  },
  {
    id: 'bieap-class-12',
    institution: 'Board of Intermediate Education, Andhra Pradesh',
    degree: 'Class 12',
    period: 'March 2024',
    statusOrGrade: 'Grade A',
    score: '837/1000 • 83.7%',
  },
  {
    id: 'bhashyam-class-10',
    institution: 'Bhashyam EM HS, Pithapuram, East Godavari-I',
    degree: 'Class 10',
    period: 'March 2022',
    statusOrGrade: 'First Division',
    score: '544/600 • 90.67%',
  },
];

const aiPresets: AiPromptPreset[] = [
  {
    id: 'preset-profile',
    command: 'profile --summary',
    label: 'About & Focus',
    response: `${profile.name}\n${education[0].degree} • ${education[0].institution} (${education[0].period})\nFocus: ${profile.focusAreas.join(' & ')}\nLocation: ${profile.location}`,
  },
  {
    id: 'preset-stack',
    command: 'skills --list',
    label: 'Tech Stack',
    response: skillCategories
      .map((cat) => `${cat.category}: ${cat.items.join(', ')}`)
      .join('\n'),
  },
  {
    id: 'preset-certs',
    command: 'certs --verified',
    label: 'Certifications',
    response: certifications
      .map(
        (cert, idx) =>
          `${idx + 1}. ${cert.title} (${cert.issuer}, ${cert.date})${cert.certNo ? ` • Cert. No: ${cert.certNo}` : ''}`
      )
      .join('\n'),
  },
  {
    id: 'preset-lab',
    command: 'lab --status',
    label: 'Active Lab',
    response: labProjects
      .map((proj) => `${proj.pipelineId} [${proj.status}] ${proj.title} — ${proj.plannedStack.join(', ')}`)
      .join('\n'),
  },
];

export const portfolioData: PortfolioData = {
  profile,
  focusTracks,
  skillCategories,
  certifications,
  labProjects,
  education,
  aiPresets,
};
