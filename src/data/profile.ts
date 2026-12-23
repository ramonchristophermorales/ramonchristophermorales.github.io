import type { ImageMetadata } from 'astro';

import pim1 from '../assets/projects/pim-one.png';
import pim2 from '../assets/projects/pim-two.png';
import pim3 from '../assets/projects/pim-three.png';
import pim4 from '../assets/projects/pim-four.png';
import kt1 from '../assets/projects/kt-one.png';
import kt2 from '../assets/projects/kt-two.png';
import kt3 from '../assets/projects/kt-three.png';
import kt4 from '../assets/projects/kt-four.png';
import kt5 from '../assets/projects/kt-five.png';
import bk1 from '../assets/projects/bk-one.png';
import nes1 from '../assets/projects/nes-one.png';
import nes2 from '../assets/projects/nes-two.png';
import nes3 from '../assets/projects/nes-three.png';
import ups1 from '../assets/projects/ups-one.png';
import rc1 from '../assets/projects/rc-one.png';
import ws1 from '../assets/projects/ws-one.png';
import eb1 from '../assets/projects/eb-one.png';
import io1 from '../assets/projects/io-one.png';

export const profile = {
  name: 'Ramon Christopher Morales',
  shortName: 'Ramon',
  role: 'Senior Full-Stack Developer · Laravel, Vue.js, React · Team Lead',
  location: 'Angeles City, Philippines',
  timezone: 'UTC+8',
  availability: 'Open to freelance & remote roles',
  headline: 'I build reliable web platforms that teams and customers depend on.',
  intro:
    'Senior full-stack developer with 10+ years building and maintaining production web applications in Laravel, Vue.js and React for clients in the Netherlands, Australia, the United States and Asia. I take products from first build to live support, with particular strength in API integrations, real-time features and partner portals.',
  about: [
    "Completed Anthropic's Claude Code 101 course in December 2026.",
    'Scrum-trained team lead with 3+ years leading a development team.',
  ],
  email: 'ramon@moralesprojects.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/ramonchristophermorales/',
    github: 'https://github.com/ramonchristophermorales',
  },
  stats: [
    { value: '10+', label: 'Years shipping production software' },
    { value: '9', label: 'Featured client products' },
    { value: '4', label: 'Continents of clients' },
  ],
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  date: string;
  summary: string;
  role: string;
  // What changed because of the work. Only facts from the resume or a testimonial.
  result?: string;
  technologies: string[];
  images: ImageMetadata[];
  url?: string;
  urlLabel?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    slug: 'pim',
    name: 'R-Go Tools PIM',
    category: 'Web App',
    date: 'Oct 2024 — Oct 2026',
    url: 'https://pim.r-go-tools.nl/',
    urlLabel: 'Partner login',
    technologies: ['Laravel', 'Vue.js', 'SOAP API', 'XML / Excel exports'],
    images: [pim1, pim2, pim3, pim4],
    summary:
      'A Product Information Management portal for R-Go Tools that gives partners self-service access to high-resolution product imagery, certificates, brochures and complete product specifications in XML and Excel formats.',
    role: 'Built the portal from scratch as sole full-stack developer: backend, frontend, SOAP integration and XML and Excel exports.',
    result: 'Partners find and download product images, certificates and specifications themselves.',
  },
  {
    slug: 'keystest',
    name: 'KeysTest',
    category: 'Web App',
    date: 'Mar 2022 — Present',
    url: 'https://www.keystest.nl/',
    technologies: ['Laravel', 'React', 'Vue.js', 'WordPress', 'WebSockets', 'REST API', 'PDF generation'],
    images: [kt1, kt2, kt3, kt4, kt5],
    summary:
      'An interactive personality and development platform by the Keys Foundation (NL). Users discover their strengths, values, talents, focus and perspective through a three-step track — Discover, Activate, Multiply — with optional certified coaches.',
    role: 'Build and maintain the platform, including its assessment engine, coach features over WebSockets and PDF reports.',
    result: 'Users work with coaches in real time and get personalised PDF reports.',
  },
  {
    slug: 'nespresso',
    name: 'Nespresso Philippines',
    category: 'E-commerce',
    date: 'Aug 2017 — May 2022',
    url: 'https://www.nespresso.ph/',
    technologies: ['WordPress', 'WooCommerce', 'REST API', 'Warehouse (WMS) API'],
    images: [nes1, nes2, nes3],
    summary:
      'The online store for Nespresso in the Philippines — a premium shopping experience for machines, capsules and accessories on web and mobile, with next-day delivery in Metro Manila.',
    role: 'Pioneered the online store by customising WordPress and WooCommerce and integrating warehouse APIs.',
    result: 'Real-time inventory, and support for next-day delivery in Metro Manila.',
  },
  {
    slug: 'brookz',
    name: 'Brookz Kennisbank',
    category: 'Web App',
    date: 'Sep 2020 — Mar 2022',
    url: 'https://www.brookz.nl/kennisbank',
    technologies: ['JavaScript', 'CSS', 'BEM', 'Responsive design'],
    images: [bk1],
    summary:
      'The knowledge centre of the Brookz platform: a rich content library supporting entrepreneurs, investors and advisors through buying, selling, valuing and financing businesses in the Dutch SME market.',
    role: 'Owned the frontend of the knowledge centre and its integration with backend services.',
  },
  {
    slug: 'ups',
    name: 'UPS Workflow System',
    category: 'Web App',
    date: 'Sep 2019 — Mar 2020',
    url: 'https://ops.upsystems.com.au/',
    urlLabel: 'Client login',
    technologies: ['Laravel', 'Vue.js', 'REST API'],
    images: [ups1],
    summary:
      'A secure cloud portal for Universal Property Systems that coordinates offshore virtual assistants and Australian real-estate clients — task management, performance monitoring and workflow automation.',
    role: 'Built task management, workflow automation and performance tracking in Laravel and Vue.js.',
    result: 'One portal connects offshore assistants with Australian real-estate clients.',
  },
  {
    slug: 'reward-centre',
    name: 'Reward Centre',
    category: 'Web App',
    date: 'Jan 2016 — Sep 2019',
    status: 'Acquired by Blackhawk Network',
    technologies: ['PHP', 'JavaScript', 'Jaspersoft', 'REST API'],
    images: [rc1],
    summary:
      "Solterbeck's incentive management software powering points-based and tiered programs: sales incentives, employee recognition, channel incentives, call-centre R&R, lead generation and peer nomination.",
    role: 'Started as a developer, was promoted to Team Lead and Scrum Master, and led development through the acquisition.',
    result: 'Fewer reopened tickets, release months with zero reported bugs, and an acquisition by Blackhawk Network.',
  },
  {
    slug: 'wisebread',
    name: 'Wise Bread',
    category: 'Website',
    date: 'Jul 2016 — May 2017',
    url: 'https://www.wisebread.com/',
    technologies: ['PHP', 'JavaScript', 'REST API', 'CSS'],
    images: [ws1],
    summary:
      'A personal-finance community with more than a million monthly views that needed continuous monitoring and improvement for its editors and readers.',
    role: 'Delivered custom modules and performance optimisations.',
    result: 'Served an audience of 1M+ monthly views.',
  },
  {
    slug: 'earlybird',
    name: 'Earlybird',
    category: 'Web App',
    date: '2015 · Koodi Systems',
    url: 'https://www.earlybird.dk/',
    technologies: ['Laravel', 'Drupal', 'JavaScript', 'Responsive design'],
    images: [eb1],
    summary:
      'Makes fine dining in Denmark 33% more affordable. The existing application was rebuilt to be faster, simpler and mobile-friendly, with new features that made operations more efficient.',
    role: 'Rebuilt the app and added new features for running operations.',
    result: 'A faster, simpler and mobile-friendly app.',
  },
  {
    slug: 'insightout',
    name: 'InsightOut',
    category: 'MVP',
    date: '2015 · Koodi Systems',
    technologies: ['Laravel', 'CouchDB', 'IoT', 'NoSQL'],
    images: [io1],
    summary:
      'An analytics platform that improves indoor spaces — schools, government buildings, offices — by analysing internal climate and energy consumption.',
    role: 'Built the MVP as full-stack developer.',
    result: 'An early version the team used to validate the product with real users.',
  },
];

export const experience = [
  {
    company: 'Self-employed',
    position: 'Freelance Full-Stack Developer',
    place: 'Remote',
    date: 'Mar 2022 — Present',
    highlights: [
      'R-Go Tools PIM (Netherlands): built a product information portal from scratch as sole full-stack developer. Partners can find and download product images, certificates and specifications themselves.',
      'KeysTest (Keys Foundation, Netherlands): build and maintain a personality and development platform, including its assessment engine, real-time coach interactions over WebSockets and personalised PDF reports.',
      'Own backend, frontend and integrations end to end, and deliver technical documentation and user training with every project.',
    ],
    skills: ['Laravel', 'Vue.js', 'React', 'SOAP APIs', 'WebSockets'],
  },
  {
    company: 'Nespresso Philippines',
    position: 'Freelance Web Developer (part-time)',
    place: 'Remote, alongside the roles below',
    date: 'Aug 2017 — May 2022',
    highlights: [
      'Pioneered the Nespresso Philippines online store for web and mobile by customising WordPress and WooCommerce.',
      'Integrated warehouse APIs to provide real-time inventory and support next-day delivery in Metro Manila.',
    ],
    skills: ['WordPress', 'WooCommerce', 'REST APIs'],
  },
  {
    company: 'CodingChiefs (CCTalents)',
    position: 'Lead Developer',
    place: 'Clark, Philippines',
    date: 'Sep 2020 — Mar 2022',
    highlights: [
      'Led development of client web applications and set team standards for tooling and code quality.',
      'Owned the frontend of the Brookz Kennisbank, the knowledge centre of a Dutch platform for buying and selling SMEs, and its integration with backend services.',
      'Ran technical interviews to hire developers, and reported progress and risks to clients and management.',
    ],
    skills: ['Laravel', 'Vue.js', 'CSS / BEM', 'Technical interviewing'],
  },
  {
    company: 'Cloudstaff Philippines Inc.',
    position: 'Senior Software Engineer, Team Lead and Scrum Master',
    place: 'Angeles City, Philippines',
    date: 'Jan 2016 — Sep 2020',
    highlights: [
      'Promoted from Software Engineer to Senior, then to Scrum Master and Team Lead, within one year.',
      'Led development of Reward Centre, Solterbeck’s sales-incentive and employee-recognition platform, through its acquisition by Blackhawk Network.',
      'Introduced process improvements that reduced reopened tickets and achieved release months with zero reported bugs, per Blackhawk Network APAC leadership.',
      'Built task management, workflow automation and performance tracking in Laravel and Vue.js for Universal Property Systems, connecting offshore assistants with Australian real-estate clients.',
      'Delivered custom modules and performance optimisations for Wise Bread, a US personal-finance site with 1M+ monthly views.',
    ],
    skills: ['Scrum', 'Laravel', 'Vue.js', 'PHP', 'JavaScript'],
  },
  {
    company: 'Koodi Systems',
    position: 'Senior Web Developer',
    place: 'City of San Fernando, Philippines',
    date: 'Nov 2014 — Sep 2015',
    highlights: [
      'Promoted from Junior PHP Developer to Senior Web Developer within five months.',
      'Led the team building a restaurant reservation platform with payments, an embeddable widget and a RESTful API.',
      'Rebuilt Earlybird, a Danish dining app, to be faster and mobile-friendly, and built the MVP of InsightOut, an IoT analytics platform for indoor climate and energy use.',
    ],
    skills: ['PHP', 'Laravel', 'REST APIs'],
  },
  {
    company: 'Philippine State College of Aeronautics',
    position: 'Instructor',
    place: 'Basa Air Base Campus',
    date: 'Jun 2013 — Mar 2015',
    highlights: ['Led ICT systems research, and proposed and won approval for centralised computerisation of the school.'],
    skills: ['Teaching', 'Research'],
  },
];

export const skills = [
  { title: 'Backend', items: ['PHP', 'Laravel', 'Node.js', 'REST APIs', 'SOAP APIs', 'WebSockets', 'CodeIgniter'] },
  { title: 'Frontend', items: ['Vue.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SASS'] },
  {
    title: 'Data',
    items: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB', 'CouchDB', 'SQLite', 'Supabase', 'Prisma', 'Drizzle ORM'],
  },
  { title: 'CMS and e-commerce', items: ['WordPress', 'WooCommerce'] },
  { title: 'Engineering', items: ['Git', 'Docker', 'CI/CD', 'TDD', 'BDD', 'Code review', 'Ubuntu Linux', 'DigitalOcean'] },
  { title: 'Leadership', items: ['Scrum', 'Product ownership', 'Technical interviewing', 'Jira', 'ClickUp'] },
  { title: 'AI (self-directed projects)', items: ['Claude Code', 'Claude API', 'Prompt engineering', 'AI agents', 'Tool use'] },
];

// Shown first; everything else in `skills` sits behind "Show the other skills".
export const coreSkills = [
  'Laravel', 'PHP', 'Vue.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js',
  'REST APIs', 'WebSockets', 'MySQL', 'PostgreSQL', 'WordPress', 'WooCommerce', 'Docker',
];

export const certifications: { name: string; url?: string }[] = [
  { name: 'Certified ScrumMaster (CSM), Scrum Alliance, held 2018 — 2021' },
  { name: 'Certified Scrum Product Owner (CSPO), Scrum Alliance, held 2019 — 2021' },
  {
    name: 'Claude Code 101, Claude Academy (Anthropic), December 2026',
    url: 'https://academy.claude.com/verify/e26ef2582b09d47138875ed4795e816a',
  },
  { name: 'Professional Civil Service Eligibility, Civil Service Commission Philippines' },
];

export const education = [
  {
    school: 'Tarlac State University',
    degree: 'Master of Information Technology',
    date: '2013 — 2016',
    note: 'Coursework completed',
  },
  {
    school: 'Tarlac State University',
    degree: 'Bachelor of Science in Information Systems',
    date: '2006 — 2012',
  },
];

// Most specific first: the first one is what most visitors read.
export const testimonials = [
  {
    quote:
      'With Ramon’s technical skill and teamwork we’ve added structure and reliability to our new-feature development, reduced reopens and even had months without any bugs.',
    author: 'Dan Libbesson',
    position: 'International Lead, Corporate Technology — Blackhawk Network APAC',
    location: 'Melbourne, Australia',
  },
  {
    quote:
      '[Ramon] always did his best to deliver products to clients ASAP with no issue. He always thought out of the box which was a great bonus for us.',
    author: 'Orod Semsarzadeh',
    position: 'Head of Technology, Solterbeck',
    location: 'Melbourne, Australia',
  },
  {
    quote:
      'He always met required deadlines and proved to have a strong work ethic. He enthusiastically tackled every task using his solid problem solving and skilled technical proficiencies.',
    author: 'Sarah Sandas',
    position: 'Head of Customer Relations, Universal Property Systems',
    location: 'Sylvania, Australia',
  },
  {
    quote:
      'He is someone very reliable especially when it comes to complex projects involving tight deadlines, he always delivers. He thinks along on cost-effective solutions for client requests.',
    author: 'Ingrid Leenders',
    position: 'Perm Consultant, Gi Group',
    location: 'Amsterdam, Netherlands',
  },
  {
    quote:
      'Ramon is a true full-stack developer — capable, reliable, and always thinking one step ahead. No matter how complex or urgent the challenge, Ramon shows up — present, focused, and determined to see it through. Ramon is someone you want on your team when quality, flexibility, and trust matter.',
    author: 'John Roeland',
    position: 'Founder, Bij het VUUR coaching',
    location: 'Amsterdam, Netherlands',
  },
];
