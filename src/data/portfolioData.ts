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
  category: 'Commercial & BD' | 'Operations & Field' | 'Client & Relationship' | 'Mobility & Licenses';
}

export const candidateData = {
  name: 'Mohamed Ramees TK',
  title: 'Sales • Marketing • Business Development',
  shortTitle: 'Sales, Marketing & BD Professional',
  phone: '+91 7736690830',
  phoneClean: '+917736690830',
  email: 'rameezsamadthonikadavath@gmail.com',
  whatsappUrl: 'https://wa.me/917736690830?text=Hello%20Mohamed%20Ramees%20TK%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity%20in%20Oman.',
  locationBadge: 'Muscat / GCC & India',
  availabilityStatus: 'Open to Sales & Business Development Opportunities in Oman',
  relocationStatus: 'Available for immediate relocation to Oman',
  drivingLicense: 'Valid Indian Light Vehicle Driving License',
  futureLicense: 'Willing to obtain Omani light and heavy vehicle license upon arrival',
  
  photoUrl: '/profile.jpg',
  cvPdfUrl: '/Mohamed_Ramees_TK_CV.pdf',

  heroDescription: '11+ years of experience across sales, business development, retail, automotive and technology.',

  careerSnapshot: [
    {
      metric: '11+ Years',
      label: 'Professional Experience',
      sub: 'Sales, business development & commercial operations'
    },
    {
      metric: 'Sales',
      label: 'Customer & Field Sales',
      sub: 'Relationship management, client visits & account growth'
    },
    {
      metric: 'Business Development',
      label: 'Partnerships & Growth',
      sub: 'Market expansion, client acquisition & strategic outreach'
    },
    {
      metric: 'Oman / GCC',
      label: 'Business Development Exposure',
      sub: 'Muscat market experience as BD Head at DTBS Oman'
    }
  ],

  sectorTags: 'Automotive • Retail • Technology',

  coreSkills: [
    'Sales & Business Development',
    'Field Sales & Client Visits',
    'Marketing & Lead Generation',
    'Customer Relationship Management',
    'Retail & Store Operations',
    'Team Coordination',
    'After-Sales Service',
    'Inventory & Cash Handling',
    'Sales Strategy',
    'Market Research',
    'Partnership Development'
  ],

  summary:
    'Results-driven Sales, Marketing, and Business Development professional with 11+ years of progressive commercial experience across India and the GCC. Proven background spanning corporate automotive relationship management, international GCC business expansion, retail business ownership, operational management, and mobile application development. Recognized for strong field sales execution, cross-functional team coordination, strategic client relationship management, and hands-on operational leadership.',

  // About highlight points
  aboutPoints: [
    { title: '11+ Years Experience', description: 'Extensive track record across sales, business development, retail ownership, and operational leadership.' },
    { title: 'Oman & GCC Exposure', description: 'Direct strategic business development leadership based in Muscat, navigating regional commercial partnerships.' },
    { title: 'Automotive & Retail Focus', description: 'Deep operational immersion from managing Maruti Suzuki dealership accounts to running independent retail enterprises.' },
    { title: 'Relationship & Field Sales', description: 'Proven capability in direct client engagement, on-site field visits, after-sales coordination, and account retention.' },
    { title: 'Team Leadership', description: 'Experienced in motivating sales representatives, scheduling daily shifts, and steering cross-functional initiatives.' },
    { title: 'Tech-Enabled Execution', description: 'Hands-on background in mobile app development (Flutter) and digital lead generation workflows.' },
  ],

  // Career highlights
  careerHighlights: [
    {
      id: 'hl-1',
      title: '11+ Years Experience',
      subtitle: 'Comprehensive career spanning sales, marketing, store ownership, and operational oversight since 2014.',
      category: 'Experience',
    },
    {
      id: 'hl-2',
      title: 'Sales & Business Development',
      subtitle: 'Spearheading strategic outreach, lead generation, partner acquisition, and top-line commercial growth.',
      category: 'Core Competency',
    },
    {
      id: 'hl-3',
      title: 'Team Leadership Experience',
      subtitle: 'Directed and mentored cross-functional teams, retail store staff, and field sales personnel to achieve targets.',
      category: 'Leadership',
    },
    {
      id: 'hl-4',
      title: 'Oman / GCC Exposure',
      subtitle: 'Directed business development initiatives across Muscat, cultivating regional partnerships and stakeholder ties.',
      category: 'Regional Expertise',
    },
    {
      id: 'hl-5',
      title: 'Automotive & Retail Experience',
      subtitle: 'Hands-on experience in automotive relationship management at Maruti Suzuki and independent fashion retail ownership.',
      category: 'Industry Sectors',
    },
    {
      id: 'hl-6',
      title: 'Customer Relationship Management',
      subtitle: 'Managing key accounts, advising on product selection, conducting consistent follow-ups, and retaining loyalty.',
      category: 'Client Success',
    },
    {
      id: 'hl-7',
      title: 'Field Sales & Client Visits',
      subtitle: 'Active on-ground field visits, face-to-face negotiations, supplier management, and localized territory development.',
      category: 'Field Execution',
    },
    {
      id: 'hl-8',
      title: 'Flutter / Mobile App Development',
      subtitle: 'Cross-platform app development background alongside commercial roles, bridging technical and business requirements.',
      category: 'Technology',
    },
    {
      id: 'hl-9',
      title: 'Valid Indian Light Vehicle License',
      subtitle: 'Active clean license with extensive field driving experience; ready to convert to Omani license immediately.',
      category: 'Mobility',
    },
  ],

  // Skills
  skills: [
    {
      title: 'Sales & Business Development',
      description: 'End-to-end commercial development, regional market penetration, partnership pipeline management, and client acquisition.',
      category: 'Commercial & BD',
    },
    {
      title: 'Field Sales & Client Visits',
      description: 'Conducting in-person client visits, territory coverage, field product presentations, and relationship building.',
      category: 'Commercial & BD',
    },
    {
      title: 'Marketing & Lead Generation',
      description: 'Customer inquiries handling, strategic outreach campaigns, inquiry follow-ups, and market opportunity research.',
      category: 'Commercial & BD',
    },
    {
      title: 'Retail & Store Operations',
      description: 'Day-to-day store management, merchandising, supplier negotiations, local delivery logistics, and workflow scheduling.',
      category: 'Operations & Field',
    },
    {
      title: 'Inventory & Cash Handling',
      description: 'Stock tracking, supplier invoice reconciliation, daily cash settlements, financial record maintenance, and loss prevention.',
      category: 'Operations & Field',
    },
    {
      title: 'Team Coordination',
      description: 'Supervising sales teams, cross-functional collaboration, staff motivation, setting clear sales targets, and scheduling.',
      category: 'Operations & Field',
    },
    {
      title: 'Customer Relationship Management',
      description: 'Comprehensive client advisory, needs assessment, expectation management, and long-term stakeholder retention.',
      category: 'Client & Relationship',
    },
    {
      title: 'After-Sales Service',
      description: 'Service coordination, post-purchase communication, maintaining stringent company service standards, and issue resolution.',
      category: 'Client & Relationship',
    },
    {
      title: 'Valid Indian Driving License — Light Vehicle',
      description: 'Extensive driving experience for stock transport, business errands, field visits, and localized commercial travel.',
      category: 'Mobility & Licenses',
    },
  ] as SkillItem[],

  // Professional Experience strictly from CV
  experiences: [
    {
      id: 'maruti-suzuki',
      role: 'Relationship Manager',
      company: 'Maruti Suzuki',
      location: 'India',
      period: 'Jun 2025 – Present',
      isCurrent: true,
      highlightBadge: 'Automotive Sector',
      responsibilities: [
        'Manage customer relationships, sales coordination, and after-sales service support',
        'Guide clients through product selection, follow-ups, and service communication',
        'Conduct field visits and client meetings',
        'Ensure customer satisfaction and maintain company service standards',
      ],
    },
    {
      id: 'dtbs-oman',
      role: 'Business Development Head',
      company: 'DTBS Oman',
      location: 'Muscat, Oman',
      period: 'Dec 2024 – Apr 2025',
      isCurrent: false,
      highlightBadge: 'GCC / Muscat Leadership',
      responsibilities: [
        'Led strategic business development initiatives across Muscat and GCC regions',
        'Identified and pursued new partnership opportunities',
        'Oversaw and guided a cross-functional team',
        'Conducted market research and competitive analysis',
        'Built and maintained relationships with key stakeholders, clients and regional partners',
      ],
    },
    {
      id: 'brototype',
      role: 'Business Development Executive & App Developer',
      company: 'Brototype',
      location: 'Calicut, India',
      period: 'Oct 2023 – Dec 2024',
      isCurrent: false,
      highlightBadge: 'Technology & BD',
      responsibilities: [
        'Generated leads and managed customer inquiries and follow-ups',
        'Supported marketing and outreach initiatives',
        'Developed cross-platform mobile applications using Flutter with internal teams',
      ],
    },
    {
      id: 'ayra-fashion',
      role: 'Retail Business Owner',
      company: 'Ayra Fashion',
      location: 'Valanchery, India',
      period: 'Apr 2021 – Apr 2023',
      isCurrent: false,
      highlightBadge: 'Retail Enterprise Owner',
      responsibilities: [
        'Managed daily store operations',
        'Managed customer service and staff supervision',
        'Oversaw inventory control, sales tracking and marketing activities',
        'Coordinated suppliers and local deliveries',
        'Handled driving for stock transport and business errands',
      ],
    },
    {
      id: 'tks-egg-store',
      role: 'Operations Manager',
      company: 'TKS Egg Store',
      location: 'Valanchery, India',
      period: 'Feb 2014 – Mar 2021',
      isCurrent: false,
      highlightBadge: 'Operations & Commercial',
      responsibilities: [
        'Directed sales strategies and set targets',
        'Motivated and supervised the sales team',
        'Supervised daily operations and scheduling',
        'Managed customer support',
        'Managed financial records, cash handling and inventory',
        'Coordinated local transport and delivery operations',
      ],
    },
  ] as Experience[],

  // Education
  education: [
    {
      degree: 'BBA (Bachelor of Business Administration)',
      institution: 'Bharathiar University',
      location: 'Coimbatore, India',
      note: 'Comprehensive foundation in business management, organizational behavior, marketing principles, and commercial strategy.',
    },
    {
      degree: 'Mobile App Development (Flutter)',
      institution: 'Brototype',
      location: 'Calicut, India',
      note: 'Hands-on engineering in cross-platform mobile application architecture, state handling, and digital product delivery.',
    },
  ] as EducationItem[],

  // Languages
  languages: [
    {
      name: 'English',
      context: 'Corporate communication, executive correspondence, contract negotiations, and regional stakeholder management',
      badge: 'Professional Working',
    },
    {
      name: 'Malayalam',
      context: 'Native language with complete fluency in spoken and written commercial coordination',
      badge: 'Native / Primary',
    },
    {
      name: 'Tamil',
      context: 'Fluent conversational coordination across multi-regional Indian and expatriate teams in the GCC',
      badge: 'Conversational Fluency',
    },
  ],

  // Oman Readiness details
  omanDetails: {
    availability: 'Available for immediate relocation to Oman',
    drivingLicense: 'Valid Indian Driving License — Light Vehicle',
    futureLicense: 'Willing to obtain Omani light and heavy vehicle license upon arrival',
    openRoles: 'Open to Sales, Marketing, Business Development, or Driving roles across Oman',
    regionalStrengths: [
      'Prior on-ground business development experience directly in Muscat, Oman',
      'Familiarity with Omani business culture, corporate negotiations, and partner relationship building',
      'Demonstrated field mobility with active driving background for client visits, deliveries, and business trips',
      'Immediate availability for interview scheduling and fast mobilization without prolonged notice periods',
    ],
  },
};
