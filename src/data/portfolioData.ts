export type LabProjectStatus = 'In Progress' | 'Coming Soon';

export interface ProfileData {
  name: string;
  monumentFirst: string;
  monumentSecond: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  availabilityLabel: string;
  summary: string;
  focusAreas: readonly string[];
  portraitFront: string;
}

export interface FocusTrack {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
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
}

export interface PortfolioData {
  profile: ProfileData;
  focusTracks: FocusTrack[];
  skillCategories: SkillCategory[];
  certifications: CertificationItem[];
  labProjects: LabProject[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Chavvakula Pavan Siva Satya Sai',
    monumentFirst: 'PAVAN',
    monumentSecond: 'SIVA',
    location: 'Phagwara, Punjab',
    email: 'pavansivachavvkula@gmail.com',
    github: 'https://github.com/pavansivachavvakula',
    linkedin: 'https://www.linkedin.com/in/pavansivasatyasai',
    availabilityLabel: 'Open to Internships',
    summary:
      'Second-year B.Tech Computer Science and Technology student at Lovely Professional University (expected 2029) with a foundation in Python, C, C++, web fundamentals (HTML, CSS, JavaScript), and databases (PostgreSQL, MySQL, MongoDB). Eager to apply problem-solving skills and build practical experience through internships and collaborative software projects.',
    focusAreas: ['Cloud Computing', 'Artificial Intelligence'],
    portraitFront: `${import.meta.env.BASE_URL}assets/pavan-portrait.png`,
  },

  focusTracks: [
    {
      id: 'cloud-computing',
      title: 'Cloud Computing',
      subtitle: 'Infrastructure & Persistence',
      description:
        'Studying how Linux systems, relational schemas, and document stores underpin reliable cloud applications.',
      points: [
        'Linux, Windows, and macOS environments',
        'PostgreSQL, MySQL, and MongoDB data modeling',
        'Versioned collaboration with Git and GitHub',
      ],
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      subtitle: 'Python & Applied Logic',
      description:
        'Applying a Python, C, and C++ programming foundation toward structured data workflows and intelligent tools.',
      points: [
        'Python Fundamentals (Part 1 & Part 2)',
        '150-hour Computer Programming curriculum',
        'Cybersecurity awareness from Cisco Networking Academy',
      ],
    },
  ],

  skillCategories: [
    {
      id: 'programming-web',
      category: 'Programming & Web',
      items: ['Python', 'C', 'C++', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'databases',
      category: 'Databases',
      items: ['PostgreSQL', 'MySQL', 'MongoDB'],
    },
    {
      id: 'operating-systems',
      category: 'Operating Systems',
      items: ['Windows', 'Linux', 'macOS'],
    },
    {
      id: 'developer-tools',
      category: 'Developer Tools',
      items: ['Git', 'GitHub', 'VS Code'],
    },
    {
      id: 'spoken-languages',
      category: 'Spoken Languages',
      items: ['Telugu (Native)', 'English', 'Hindi'],
    },
  ],

  certifications: [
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
        'Extended Python fundamentals covering modular logic, data structures, and problem solving.',
      hasVerifyPlaceholder: true,
      verifyUrl: '',
    },
    {
      id: 'infosys-python-1',
      title: 'Programming Fundamentals using Python – Part 1',
      issuer: 'Infosys Springboard',
      date: 'August 20, 2026',
      description:
        'Core Python syntax, control flow, functions, and structured programming foundations.',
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
  ],

  labProjects: [
    {
      id: 'cloud-resource-monitor',
      pipelineId: 'LAB-01',
      title: 'Cloud System Metrics Monitor',
      domain: 'Cloud Computing',
      status: 'In Progress',
      summary:
        'Python and Linux service logging CPU and memory telemetry into PostgreSQL with a lightweight web interface.',
      plannedStack: ['Python', 'Linux', 'PostgreSQL', 'JavaScript'],
    },
    {
      id: 'ai-study-assistant',
      pipelineId: 'LAB-02',
      title: 'AI Course Notes Search',
      domain: 'Artificial Intelligence',
      status: 'Coming Soon',
      summary:
        'Python and MongoDB indexing tool to organize technical coursework and surface structured answers quickly.',
      plannedStack: ['Python', 'MongoDB', 'HTML', 'CSS'],
    },
    {
      id: 'cloud-auth-api',
      pipelineId: 'LAB-03',
      title: 'Cloud API & Auth Starter',
      domain: 'Cloud & Security',
      status: 'Coming Soon',
      summary:
        'Modular REST backend template pairing MySQL persistence with input validation and security fundamentals.',
      plannedStack: ['Python', 'JavaScript', 'MySQL', 'Git'],
    },
  ],

  education: [
    {
      id: 'lpu-btech',
      institution: 'Lovely Professional University (LPU), Phagwara, Punjab',
      degree: 'B.Tech in Computer Science and Technology',
      period: '2025 – 2029 Expected',
      statusOrGrade: '2nd Year / 3rd Semester',
    },
    {
      id: 'bieap-class-12',
      institution: 'Board of Intermediate Education, Andhra Pradesh',
      degree: 'Class 12',
      period: 'March 2024',
      statusOrGrade: 'Grade A',
      score: '837/1000 · 83.7%',
    },
    {
      id: 'bhashyam-class-10',
      institution: 'Bhashyam EM HS, Pithapuram, East Godavari-I',
      degree: 'Class 10',
      period: 'March 2022',
      statusOrGrade: 'First Division',
      score: '544/600 · 90.67%',
    },
  ],
};
