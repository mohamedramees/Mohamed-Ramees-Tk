/**
 * Single Source of Truth for Mohamed Ramees TK Portfolio
 * Strictly adheres to the provided CV without any invented data, statistics, or metrics.
 */

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  highlightBadge?: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  note?: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
}

export interface SkillItem {
  title: string;
  description: string;
  category: 'Commercial & BD' | 'Operations & Field' | 'Technical & AI' | 'Mobility & Languages';
}

export interface SkillGroup {
  groupTitle: string;
  items: string[];
}

export const candidateData = {
  name: 'Mohamed Ramees TK',
  title: 'Sales Executive | Retail & EdTech Sales | Business Development',
  shortTitle: 'Sales Executive | Retail & EdTech Sales | Business Development',
  phone: '+91 7736690830',
  phoneClean: '+917736690830',
  email: 'rameezsamadthonikadavath@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mohamed-ramees-tk-5a5281298?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  whatsappUrl: 'https://wa.me/917736690830?text=Hello%20Mohamed%20Ramees%20TK%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity%20in%20Oman.',
  locationBadge: 'Available for immediate relocation to Oman',
  availabilityStatus: 'Available for immediate relocation to Oman | Valid Indian Driving License',
  relocationStatus: 'Available for immediate relocation to Oman',
  drivingLicense: 'Valid Indian driving license (light vehicle)',
  futureLicense: 'Willing to travel for customer visits and to obtain an Omani license on arrival',

  photoUrl: '/profile.jpg',
  cvPdfUrl: '/Mohamed_Ramees_TK_CV.pdf',

  heroDescription:
    'Customer-focused Sales Executive with 12+ years of experience in sales, business development and retail operations across the automotive, retail and EdTech sectors.',

  careerSnapshot: [
    {
      metric: '12+ Years',
      label: 'Sales, Business Development & Retail Operations',
      sub: 'Automotive, retail and EdTech sectors'
    },
    {
      metric: 'Sales & BD',
      label: 'Retail, EdTech & Field Sales',
      sub: 'Customer visits, lead follow-up & converting enquiries into sales'
    },
    {
      metric: 'Tech & AI',
      label: 'Flutter, Dart, Python, C & AI Tools',
      sub: 'ChatGPT, Claude, Gemini, Google AI Studio & AI-assisted coding'
    },
    {
      metric: 'Oman / GCC',
      label: 'Muscat Business Development Exposure',
      sub: 'Available for immediate relocation to Oman'
    }
  ],

  sectorTags: 'Automotive • Retail • EdTech',

  skillGroups: [
    {
      groupTitle: 'Sales & Business Development',
      items: [
        'Sales & Business Development',
        'EdTech Sales',
        'Customer Visits & Needs Assessment',
        'Product Explanation',
        'Lead Generation & Follow-up',
        'Converting Enquiries into Sales',
        'Digital Marketing',
        'Customer Relationship Management',
      ],
    },
    {
      groupTitle: 'Technical',
      items: [
        'Flutter',
        'Dart',
        'Python',
        'C',
        'VS Code',
        'AI-Assisted (Vibe) Coding',
        'Website Development',
      ],
    },
    {
      groupTitle: 'AI Tools',
      items: [
        'ChatGPT',
        'Claude',
        'Gemini',
        'Google AI Studio',
        'AI for Sales & Customer Communication',
        'Willing to Travel',
      ],
    },
    {
      groupTitle: 'Retail & Operations',
      items: [
        'Retail Store Operations',
        'Inventory, Sales Tracking & Cash Handling',
      ],
    },
    {
      groupTitle: 'Languages',
      items: [
        'English',
        'Malayalam',
        'Tamil',
      ],
    },
  ] as SkillGroup[],

  coreSkills: [
    'Sales & Business Development',
    'EdTech Sales',
    'Customer Visits & Needs Assessment',
    'Product Explanation',
    'Lead Generation & Follow-up',
    'Converting Enquiries into Sales',
    'Digital Marketing',
    'Customer Relationship Management',
    'Flutter, Dart, Python, C',
    'VS Code & AI-Assisted (Vibe) Coding',
    'Website Development',
    'ChatGPT, Claude, Gemini, Google AI Studio',
    'AI for Sales & Customer Communication',
    'Willing to Travel',
    'Retail Store Operations',
    'Inventory, Sales Tracking & Cash Handling',
  ],

  summary:
    'Customer-focused Sales Executive with 12+ years of experience in sales, business development and retail operations across the automotive, retail and EdTech sectors, including EdTech sales of technology training programs. Technically skilled in Flutter, Dart, Python and C, with hands-on AI-assisted (vibe) coding experience and a live website built and running. Passionate about digital marketing and comfortable using AI tools for sales and customer communication. Skilled at visiting businesses, understanding customer needs, explaining product features, following up sales leads and converting enquiries into sales. Experienced with AI tools including ChatGPT, Claude, Gemini and Google AI Studio, and VS Code for coding. Willing to travel for customer visits.',

  // Career highlights
  careerHighlights: [
    {
      id: 'hl-1',
      title: '12+ Years Experience',
      subtitle: 'Experience in sales, business development and retail operations across automotive, retail and EdTech sectors.',
      category: 'Experience',
    },
    {
      id: 'hl-2',
      title: 'Sales & Business Development',
      subtitle: 'Visiting businesses, understanding customer needs, explaining product features, and converting enquiries into sales.',
      category: 'Core Competency',
    },
    {
      id: 'hl-3',
      title: 'EdTech & Digital Marketing',
      subtitle: 'EdTech sales of technology training programs, lead generation, outreach initiatives, and digital marketing.',
      category: 'Sales & Marketing',
    },
    {
      id: 'hl-4',
      title: 'Oman / GCC Exposure',
      subtitle: 'Led business development initiatives as Business Development Head at DTBS Oman in Muscat.',
      category: 'Regional Expertise',
    },
    {
      id: 'hl-5',
      title: 'Automotive & Retail Operations',
      subtitle: 'Relationship Manager at Maruti Suzuki and Retail Business Owner at Ayra Fashion.',
      category: 'Industry Sectors',
    },
    {
      id: 'hl-6',
      title: 'Technical & AI-Assisted Coding',
      subtitle: 'Flutter, Dart, Python, C, VS Code, AI-assisted (vibe) coding, and a live website built and running.',
      category: 'Technology',
    },
    {
      id: 'hl-7',
      title: 'AI Tools for Sales & Communication',
      subtitle: 'Experienced with ChatGPT, Claude, Gemini, and Google AI Studio for sales and customer communication.',
      category: 'AI Tools',
    },
    {
      id: 'hl-8',
      title: 'Valid Indian Driving License',
      subtitle: 'Valid Indian driving license (light vehicle), willing to travel for customer visits and obtain an Omani license on arrival.',
      category: 'Mobility',
    },
  ] as HighlightItem[],

  // Skills list for structured display & CV generation
  skills: [
    {
      title: 'Sales & Business Development',
      description: 'EdTech Sales, Customer Visits & Needs Assessment, Product Explanation',
      category: 'Commercial & BD',
    },
    {
      title: 'Lead Generation & Follow-up',
      description: 'Converting Enquiries into Sales, Digital Marketing, Customer Relationship Management',
      category: 'Commercial & BD',
    },
    {
      title: 'Technical',
      description: 'Flutter, Dart, Python, C, VS Code, AI-Assisted (Vibe) Coding, Website Development',
      category: 'Technical & AI',
    },
    {
      title: 'AI Tools',
      description: 'ChatGPT, Claude, Gemini, Google AI Studio, AI for Sales & Customer Communication, Willing to Travel',
      category: 'Technical & AI',
    },
    {
      title: 'Retail Store Operations',
      description: 'Inventory, Sales Tracking & Cash Handling',
      category: 'Operations & Field',
    },
    {
      title: 'Languages',
      description: 'English, Malayalam, Tamil',
      category: 'Mobility & Languages',
    },
  ] as SkillItem[],

  // Professional Experience strictly from New CV
  experiences: [
    {
      id: 'maruti-suzuki',
      role: 'Relationship Manager',
      company: 'Maruti Suzuki',
      location: 'India',
      period: 'Jun 2025 – Aug 2026',
      isCurrent: false,
      highlightBadge: 'Automotive Sector',
      responsibilities: [
        'Visit customers and conduct client meetings to understand their needs and explain product features',
        'Follow up on sales leads and enquiries and help convert them into sales',
        'Manage customer relationships, sales coordination and after-sales service support',
        'Maintain customer satisfaction and company service standards through timely, reliable follow-up',
      ],
    },
    {
      id: 'dtbs-oman',
      role: 'Business Development Head',
      company: 'DTBS Oman',
      location: 'Muscat, Oman',
      period: 'Dec 2024 – Apr 2025',
      isCurrent: false,
      highlightBadge: 'Muscat / GCC',
      responsibilities: [
        'Led business development initiatives to expand market presence across Muscat and the GCC region',
        'Identified and pursued new partnership opportunities, resulting in a measurable increase in client acquisitions and revenue',
        'Guided a cross-functional team to align marketing, sales and client engagement strategies with business goals',
        'Conducted market research and competitive analysis; built strong relationships with key clients and partners',
      ],
    },
    {
      id: 'brototype',
      role: 'Business Development Executive & App Developer',
      company: 'Brototype (EdTech)',
      location: 'Calicut, India',
      period: 'Oct 2023 – Dec 2024',
      isCurrent: false,
      highlightBadge: 'EdTech & Development',
      responsibilities: [
        'EdTech sales: generated leads, handled customer enquiries and followed up to convert enquiries into sales',
        'Supported marketing and outreach initiatives alongside core business development duties',
        'Developed cross-platform mobile apps using Flutter with internal teams, building solid technology knowledge',
      ],
    },
    {
      id: 'ayra-fashion',
      role: 'Retail Business Owner',
      company: 'Ayra Fashion',
      location: 'Valanchery, India',
      period: 'Apr 2021 – Apr 2023',
      isCurrent: false,
      highlightBadge: 'Retail Operations',
      responsibilities: [
        'Managed daily store operations, customer service and staff supervision',
        'Oversaw inventory control, sales tracking and marketing, with first-hand knowledge of retail store workflows',
        'Handled supplier coordination and local deliveries, including driving for stock transport',
      ],
    },
    {
      id: 'tks-egg-store',
      role: 'Operations Manager',
      company: 'TKS Egg Store',
      location: 'Valanchery, India',
      period: 'Feb 2014 – Mar 2021',
      isCurrent: false,
      highlightBadge: 'Operations & Sales',
      responsibilities: [
        'Directed sales strategies, set targets and motivated the sales team to exceed expectations',
        'Supervised daily operations, scheduling and customer support',
        'Managed financial records, cash handling, inventory and local goods delivery',
      ],
    },
  ] as Experience[],

  // Education strictly from New CV
  education: [
    {
      degree: 'BBA',
      institution: 'Bharathiar University',
      location: 'Coimbatore',
    },
    {
      degree: 'Mobile App Development (Flutter)',
      institution: 'Brototype',
      location: 'Calicut',
    },
  ] as EducationItem[],

  // Languages strictly from New CV
  languages: [
    {
      name: 'English',
      context: 'English',
      badge: 'Multilingual',
    },
    {
      name: 'Malayalam',
      context: 'Malayalam',
      badge: 'Multilingual',
    },
    {
      name: 'Tamil',
      context: 'Tamil',
      badge: 'Multilingual',
    },
  ],

  // Additional Information & Oman Readiness strictly from New CV
  additionalInformation: [
    'Valid Indian driving license (light vehicle), willing to travel for customer visits and to obtain an Omani license on arrival',
    'Open to Sales Executive, Digital Marketing and Business Development roles across Oman',
    'Built and launched a live website using AI-assisted (vibe) coding',
  ],

  omanDetails: {
    availability: 'Available for immediate relocation to Oman',
    drivingLicense: 'Valid Indian driving license (light vehicle)',
    futureLicense: 'Willing to travel for customer visits and to obtain an Omani license on arrival',
    openRoles: 'Open to Sales Executive, Digital Marketing and Business Development roles across Oman',
    liveWebsite: 'Built and launched a live website using AI-assisted (vibe) coding',
  },
};
