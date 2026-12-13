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

export const REGION_ORDER = ['South Africa', 'United States / International', 'Australia', 'Middle East', 'India']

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
]
