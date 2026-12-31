// Courses listed on the /courses page. Details were taken from each provider's own website
// (checked December 2026). Dates and fees change, so visitors are told to confirm with the provider.
export type FreeCourse = {
  _id: string
  courseName: string
  provider: string
  countryRegion: string
  deliveryMode?: string
  subjectCategory?: string
  description: string
  providerLink: string
}

export const REGION_ORDER = ['South Africa', 'United Kingdom', 'United States / International', 'Australia', 'Middle East', 'India', 'Online (private providers)']

export const staticCourses: FreeCourse[] = [
  {
    _id: 'sacsc-cscm',
    courseName: 'Certificate in Shopping Centre Management (CSCM)',
    provider: 'SACSC (South African Council of Shopping Centres) with the University of Pretoria',
    countryRegion: 'South Africa',
    subjectCategory: 'Shopping centre management',
    description:
      'The South African industry body’s certificate course in shopping centre management, presented together with the University of Pretoria. Contact SACSC for the current dates, delivery format and content.',
    providerLink: 'https://sacsc.co.za/education',
  },
  {
    _id: 'sacsc-acscl',
    courseName: 'Advanced Certificate in Shopping Centre Leadership (ACSCL)',
    provider: 'SACSC with the University of Pretoria',
    countryRegion: 'South Africa',
    subjectCategory: 'Shopping centre leadership',
    description:
      'A longer, advanced programme for shopping centre professionals moving into leadership roles, run by SACSC with the University of Pretoria. The previous intake ran over roughly a year. Contact SACSC for the next intake.',
    providerLink: 'https://sacsc.co.za/education',
  },
  {
    _id: 'sadi-cscm',
    courseName: 'Shopping Centre Management (SADI 1054)',
    provider: 'SADI (Southern Africa Development Institute), Pretoria',
    countryRegion: 'South Africa',
    deliveryMode: 'Face to face or online',
    subjectCategory: 'Shopping centre management',
    description:
      'Covers retail strategy and tenant mix, tenant relations and lease negotiation, marketing and promotion, operations (facilities, security, customer service) and financial management. Aimed at shopping centre managers, retail professionals and people building a career in the field.',
    providerLink: 'https://saditraining.com/sadi-1054-shopping-centre-management-cscm/',
  },
  {
    _id: 'uj-property-management',
    courseName: 'Short Learning Programme in Property Management',
    provider: 'University of Johannesburg',
    countryRegion: 'South Africa',
    deliveryMode: 'Part-time, 10 months',
    subjectCategory: 'Property management (general)',
    description:
      'Property management theory, finance, legislation, marketing and technology tools, with a focus on commercial and industrial property in South Africa. This is a general property management programme and does not specifically mention shopping centres.',
    providerLink: 'https://www.uj.ac.za/university-courses/short-learning-programme-in-property-management',
  },
  {
    _id: 'uct-getsmarter-property-management',
    courseName: 'Property Management: Marketing, Contracts and Administration',
    provider: 'University of Cape Town, delivered through GetSmarter',
    countryRegion: 'South Africa',
    deliveryMode: 'Online',
    subjectCategory: 'Property management (general)',
    description:
      'An online short course on the principles and techniques of the property business, including marketing, leasing and managing a property portfolio, practised by managing a fictional building. It is a general property course and does not specifically mention shopping centres.',
    providerLink: 'https://ebe.uct.ac.za/cpd/events/getsmarter-property-management-marketing-contracts-and-administration',
  },
  {
    _id: 'revo-diploma-retail-leisure-place-management',
    courseName: 'Revo Diploma in Retail & Leisure Place Management (Cert HE)',
    provider: 'Revo Educational Trust, delivered by Solent University (Southampton, UK)',
    countryRegion: 'United Kingdom',
    deliveryMode: 'Online, 12 study days over 12 months',
    subjectCategory: 'Shopping centre / place management',
    description:
      'A Level 4 academic qualification (Certificate of Higher Education), created for the retail and property industry. Modules include principles of retail and leisure management, management, operations, health and safety (facilities, service charges, environmental impact), property law and data governance, and marketing. Designed to fit around a full-time job, and delivered online in English. Revo describes it as the industry qualification for centre management teams.',
    providerLink: 'https://revocommunity.org/education/revo-diploma/',
  },
  {
    _id: 'icsc-rrei',
    courseName: 'Retail Real Estate Institute',
    provider: 'ICSC (International Council of Shopping Centers)',
    countryRegion: 'United States / International',
    deliveryMode: 'Online, self-paced',
    subjectCategory: 'Retail real estate',
    description:
      'Three self-directed core courses on retail real estate, from development and initial leasing to running a project and strategy, plus an optional library of online courses on leasing, security, maintenance, finance and risk. Open to members and non-members. ICSC’s older CSM, CLS and CMD designations are no longer awarded, though existing holders keep them.',
    providerLink: 'https://www.icsc.com/attend-and-learn/professional-development/education/online-learning/retail-real-estate-institute',
  },
  {
    _id: 'pca-retail-property-core',
    courseName: 'Retail Property Core',
    provider: 'Property Council of Australia (Property Council Academy)',
    countryRegion: 'Australia',
    deliveryMode: 'Online (six weeks, self-paced) or one-day virtual classroom',
    subjectCategory: 'Retail centre management',
    description:
      'An overview of the Australian retail property industry covering management, marketing, leasing and retail sustainability. Suited to people working or hoping to work in retail centre management, leasing, marketing or administration.',
    providerLink: 'https://www.propertycouncil.com.au/online-academy-handbook/retail-property-core',
  },
  {
    _id: 'gvs-fundamentals-scm',
    courseName: 'Fundamentals of Shopping Centre Management',
    provider: 'GVS E-Learning (MECS+R)',
    countryRegion: 'Middle East',
    deliveryMode: 'Online, about 1 hour of video',
    subjectCategory: 'Shopping centre management',
    description:
      'A short video course covering operations, marketing, ancillary leasing, reporting, tenant performance, value enhancement and the role of the shopping centre manager. Presented by an industry partner with over 20 years’ experience in shopping centre management.',
    providerLink: 'https://gvsonline.mecsr.org/courses/shopping-centre-management-shannon-quilty',
  },
  {
    _id: 'gvs-shopping-centre-operations',
    courseName: 'Shopping Centre Operations',
    provider: 'GVS E-Learning (MECS+R)',
    countryRegion: 'Middle East',
    deliveryMode: 'Online, about 1 hour of video',
    subjectCategory: 'Operations',
    description:
      'Three short lessons on maintaining mall assets effectively, saving cost through efficient operations, and ensuring safety and security. Presented by the head of operations of a major mall in Muscat.',
    providerLink: 'https://gvsonline.mecsr.org/courses/shopping-centre-operations-hussain-jamal',
  },
  {
    _id: 'irf-trusted-retail-shopping-centre',
    courseName: 'Customer-Centric Retail & Shopping Centre Management',
    provider: 'IRF Trusted Mark (TRUSTED Certified Professional Programme)',
    countryRegion: 'India',
    subjectCategory: 'Shopping centre management',
    description:
      'A certified professional programme in three modules, from a 7-day module for experienced professionals to a roughly three-month professional development module. Covers retail formats, shopping centre operations, customer service, complaint handling, safety and accessibility, digital and omnichannel experience, and sustainability.',
    providerLink: 'https://irftrustedmark.org/professional-programmes-for-retail-shopping-centre-professionals/',
  },
  {
    _id: 'udemy-shopping-centre-management',
    courseName: 'Shopping Centre Management Skill Development Course',
    provider: 'Udemy',
    countryRegion: 'Online (private providers)',
    deliveryMode: 'Online, video-based, self-paced',
    subjectCategory: 'Shopping centre management',
    description:
      'A video course on shopping centre operations, leasing (including negotiating and managing agreements with tenants), marketing, facility management and safety, and shopping centre accounts. Aimed at people entering or advancing in retail and commercial property. Instructor and current price are shown on the Udemy page.',
    providerLink: 'https://www.udemy.com/course/shopping-center-management-skill-development-course/',
  },
  {
    _id: 'skillcert-shopping-mall-supermarket',
    courseName: 'Shopping Mall & Supermarket Management',
    provider: 'Skill Cert, through Reed Courses (UK)',
    countryRegion: 'Online (private providers)',
    deliveryMode: 'Online, on demand, about 1.5 hours',
    subjectCategory: 'Shopping mall management',
    description:
      'Five short video modules: introduction, operations management, retail marketing and sales promotion, financial management in retail, and tenant and vendor management. It ends with a certificate of completion and carries no formal qualification, so treat it as a short introduction.',
    providerLink: 'https://www.reed.co.uk/courses/shopping-mall-supermarket-management/504857',
  },
  {
    _id: 'bricks-clicks-mall-management-academy',
    courseName: 'Online Mall Management Academy (Level 1 and Level 2)',
    provider: 'Bricks & Clicks Academy (India)',
    countryRegion: 'Online (private providers)',
    deliveryMode: 'Online, self-paced, with live sessions',
    subjectCategory: 'Mall management',
    description:
      'Level 1 covers mall management fundamentals, customer service, tenant relationships and marketing. Level 2 covers strategic planning for mall development, financial management and budgeting, advanced marketing, and crisis management and risk mitigation. The provider offers a professional certificate.',
    providerLink: 'https://www.bricksandclicks.co.in/online-mall-management-academy/',
  },
  {
    _id: 'learntube-mall-management',
    courseName: 'Mall Management (free course)',
    provider: 'LearnTube (India)',
    countryRegion: 'Online (private providers)',
    deliveryMode: 'Online, 42 video lessons, about 8 hours',
    subjectCategory: 'Mall management',
    description:
      'A free course covering mall operations and maintenance, tenant relations, leasing, marketing, budgeting and compliance. The lessons are videos curated from YouTube and followed by quizzes. An optional certificate of completion is paid for.',
    providerLink: 'https://learntube.ai/learn/course/mall-management',
  },
]
