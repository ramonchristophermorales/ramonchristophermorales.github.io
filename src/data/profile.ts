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
  role: 'Senior Full-Stack Web Developer',
  location: 'Angeles City, Philippines',
  availability: 'Open to freelance & remote roles',
  headline: 'I build reliable web platforms that teams and customers depend on.',
  intro:
    'Full-stack developer with 10+ years building and maintaining production web applications for clients in the Netherlands, Australia, the United States and Asia. Laravel, Vue.js, React, TypeScript and WordPress, from greenfield builds to high-traffic platforms serving over a million monthly views.',
  about: [
    'Certified ScrumMaster and Scrum Product Owner with 3+ years leading a development team, credited by stakeholders with fewer reopened tickets and bug-free release months.',
    'Currently expanding into AI automation and LLM integration to build smarter workflows into the products I deliver.',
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
  technologies: string[];
  images: ImageMetadata[];
  url?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    slug: 'pim',
    name: 'R-Go Tools PIM',
    category: 'Web App',
    date: 'Oct 2024 — Oct 2026',
    url: 'https://pim.r-go-tools.nl/',
    technologies: ['Laravel', 'Vue.js', 'SOAP API', 'XML / Excel exports'],
    images: [pim1, pim2, pim3, pim4],
    summary:
      'A Product Information Management portal for R-Go Tools that gives partners self-service access to high-resolution product imagery, certificates, brochures and complete product specifications in XML and Excel formats.',
    role:
      'Led development from scratch as the full-stack developer — backend, frontend and integrations — so partners can find and download product data and assets on their own.',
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
    role:
      'Full-stack developer building and maintaining the assessment engine, coach interactions and personalised growth journeys across the whole platform.',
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
    role:
      'Pioneered the platform by customising WordPress and WooCommerce and integrating warehouse APIs for real-time inventory and delivery.',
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
    role:
      'Frontend-focused developer owning the user interface and its integration with backend services.',
  },
  {
    slug: 'ups',
    name: 'UPS Workflow System',
    category: 'Web App',
    date: 'Sep 2019 — Mar 2020',
    url: 'https://ops.upsystems.com.au/',
    technologies: ['Laravel', 'Vue.js', 'REST API'],
    images: [ups1],
    summary:
      'A secure cloud portal for Universal Property Systems that coordinates offshore virtual assistants and Australian real-estate clients — task management, performance monitoring and workflow automation.',
    role:
      'Laravel developer building and maintaining task coordination, workflow automation and performance tracking.',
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
    role:
      'Started as developer, promoted to Team Lead and Scrum Master — leading development of the reward programs through to the acquisition.',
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
    role:
      'PHP developer delivering custom modules, performance optimisations and ongoing fixes on a high-traffic site.',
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
    role: 'Full-stack developer on the revamp and the new operational features.',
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
    role: 'Full-stack developer on the MVP used to validate the product with early users.',
  },
];

export const experience = [
  {
    company: 'Self-employed',
    position: 'Freelance Full-Stack Web Developer',
    place: 'Remote · part-time client work since 2017',
    date: 'Mar 2022 — Present',
    highlights: [
      'Lead full-stack development for clients in the Netherlands and beyond, owning backend, frontend and integrations end to end.',
      'Built the R-Go Tools PIM from scratch (Oct 2024 — Oct 2026): a Laravel and Vue.js portal giving partners self-service access to product images, certificates and specifications, with SOAP integration and XML/Excel exports.',
      'Build and maintain KeysTest for the Keys Foundation (NL) with Laravel, React and Vue.js: assessment engine, real-time coach interactions over WebSockets, and personalised PDF reports.',
      'Pioneered the Nespresso Philippines online store (Aug 2017 — May 2022), customising WordPress and WooCommerce and integrating warehouse APIs for real-time inventory and next-day delivery.',
      'Resolve conflicting stakeholder requirements by proposing alternative solutions that balance cost, scope and timeline.',
      'Deliver technical documentation and user training with every project.',
    ],
    skills: ['Laravel', 'Vue.js', 'React', 'TypeScript', 'WordPress'],
  },
  {
    company: 'CodingChiefs (CCTalents)',
    position: 'Lead Developer',
    place: 'Clark, Philippines',
    date: 'Sep 2020 — Mar 2022',
    highlights: [
      'Led development and maintenance of client web applications, setting team standards for tooling and code quality.',
      'Owned the frontend of the Brookz Kennisbank, the knowledge centre of a Dutch SME acquisition platform.',
      'Converted PSD and design files into responsive, pixel-accurate interfaces and animations, enforcing CSS BEM conventions.',
      'Conducted technical interviews to assess and hire developers.',
      'Reported progress, risks and technical issues clearly to clients and management.',
    ],
    skills: ['Laravel', 'Vue.js', 'CSS / BEM', 'Technical interviewing'],
  },
  {
    company: 'Cloudstaff Philippines Inc.',
    position: 'Senior Software Engineer · Team Lead · Scrum Master',
    place: 'Angeles City, Philippines',
    date: 'Jan 2016 — Sep 2020',
    highlights: [
      'Promoted from Software Engineer to Senior Software Engineer, then to Scrum Master and Development Team Lead within one year.',
      "Led development of Reward Centre, Solterbeck's incentive-management platform, through its acquisition by Blackhawk Network.",
      'Introduced process improvements that reduced reopened tickets and achieved release months with zero reported bugs, per Blackhawk Network APAC leadership.',
      'Built task coordination, workflow automation and performance tracking for the Universal Property Systems workflow portal (Laravel, Vue.js).',
      'Delivered custom modules and performance optimisations for Wise Bread, a personal-finance site with 1M+ monthly views.',
      'Maintained web applications for the iWon Data Systems account (Mar — Sep 2020), keeping HTML, CSS and shared JavaScript consistent across applications.',
      'Spearheaded official project documentation and maintenance through project handover.',
    ],
    skills: ['Scrum', 'Laravel', 'Vue.js', 'PHP', 'JavaScript'],
  },
  {
    company: 'Koodi Systems',
    position: 'Senior Web Developer',
    place: 'City of San Fernando, Philippines',
    date: 'Nov 2014 — Sep 2015',
    highlights: [
      'Promoted from Junior PHP Developer to Senior Web Developer within five months for leadership and delivery.',
      'Led the team building a restaurant reservation platform with payments, an embeddable widget and a RESTful API.',
      'Rebuilt Earlybird (Denmark) as a faster, mobile-friendly fine-dining app, and built the InsightOut MVP for indoor climate and energy analytics.',
    ],
    skills: ['PHP', 'Laravel', 'REST API'],
  },
  {
    company: 'Philippine State College of Aeronautics',
    position: 'Instructor',
    place: 'Basa Air Base Campus',
    date: 'Jun 2013 — Mar 2015',
    highlights: [
      'Proposed and won approval for centralised computerisation of the school; served on the research and development committee.',
      'Lead researcher for ICT systems, including Airline Management and Avionics.',
      'Trained, coached and coordinated students in school events and competitions.',
    ],
    skills: ['Teaching', 'Research'],
  },
  {
    company: 'Don Bosco Technical Institute Tarlac',
    position: 'System Support Staff',
    place: 'Tarlac, Philippines',
    date: 'Apr 2012 — Nov 2012',
    highlights: [
      'Cut network and system downtime by 50% and lifted employee productivity by 5%.',
      'Reduced the cost of new device installations by 20% through better vendor and equipment selection.',
    ],
    skills: ['Networking', 'IT support'],
  },
];

export const skills = [
  { title: 'Languages', items: ['PHP', 'TypeScript', 'JavaScript', 'SQL', 'HTML5', 'CSS3', 'SASS', 'LESS'] },
  {
    title: 'Frameworks & Platforms',
    items: ['Laravel', 'Next.js', 'React.js', 'Vue.js', 'Node.js', 'WordPress', 'WooCommerce', 'CodeIgniter', 'Electron', 'jQuery'],
  },
  { title: 'Databases & ORMs', items: ['PostgreSQL', 'Supabase', 'MySQL', 'SQLite', 'MongoDB', 'Redis', 'CouchDB', 'Prisma', 'Drizzle ORM'] },
  {
    title: 'Integrations',
    items: ['REST APIs', 'SOAP APIs', 'WebSockets', 'Warehouse (WMS) APIs', 'PDF generation', 'XML & Excel exports'],
  },
  {
    title: 'Engineering practices',
    items: ['OOP', 'SOLID', 'MVC', 'TDD', 'BDD', 'CI/CD', 'Code review', 'QA testing', 'Responsive design', 'BEM', 'SEO'],
  },
  { title: 'DevOps & Tools', items: ['Git', 'Docker', 'DigitalOcean', 'Ubuntu Linux', 'Jira', 'ClickUp'] },
  {
    title: 'Leadership & Delivery',
    items: ['Scrum Master', 'Product Owner', 'Agile', 'Extreme Programming', 'Team management', 'Project management', 'Technical interviewing'],
  },
  { title: 'Learning now: AI automation', items: ['LLM APIs (Claude)', 'Prompt engineering', 'AI agents & tool use', 'Workflow automation'] },
  { title: 'Personal projects', items: ['Astro'] },
];

export const certifications = [
  'Certified ScrumMaster® (CSM®), Scrum Alliance',
  'Certified Scrum Product Owner® (CSPO®), Scrum Alliance',
  'Professional Civil Service Eligibility, Civil Service Commission Philippines',
  'Leadership Training',
  'RIOT IQ Online Assessment: IQ 122 (±4.9), November 2026',
];

export const affiliations = ['Scrum Alliance, member since 2018', 'Pampanga Developers, member since 2014'];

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

export const testimonials = [
  {
    quote:
      'Ramon is a true full-stack developer — capable, reliable, and always thinking one step ahead. No matter how complex or urgent the challenge, Ramon shows up — present, focused, and determined to see it through. Ramon is someone you want on your team when quality, flexibility, and trust matter.',
    author: 'John Roeland',
    position: 'Founder, Bij het VUUR coaching',
    location: 'Amsterdam, Netherlands',
  },
  {
    quote:
      'With Ramon’s technical skill and teamwork we’ve added structure and reliability to our new-feature development, reduced reopens and even had months without any bugs.',
    author: 'Dan Libbesson',
    position: 'International Lead, Corporate Technology — Blackhawk Network APAC',
    location: 'Melbourne, Australia',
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
      'He always met required deadlines and proved to have a strong work ethic. He enthusiastically tackled every task using his solid problem solving and skilled technical proficiencies.',
    author: 'Sarah Sandas',
    position: 'Head of Customer Relations, Universal Property Systems',
    location: 'Sylvania, Australia',
  },
  {
    quote:
      '[Ramon] always did his best to deliver products to clients ASAP with no issue. He always thought out of the box which was a great bonus for us.',
    author: 'Orod Semsarzadeh',
    position: 'Head of Technology, Solterbeck',
    location: 'Melbourne, Australia',
  },
];
