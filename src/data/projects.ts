export interface Project {
  title: string;
  description: string;
  tags: string[];
  category: 'client' | 'personal' | 'app';
  image?: string;
  logo?: string;
  logoBg?: string;
  link?: string;
  highlight?: string;
}

export const projects: Project[] = [
  {
    title: 'Amazon Autos',
    description: "Event-driven Laravel backend for Amazon's car-shopping platform. I built APIs connecting dealer systems, with 99.99% uptime and 90%+ test coverage.",
    tags: ['Laravel', 'AWS', 'PHP', 'SQS', 'Docker'],
    category: 'client',
    image: '/images/portfolio/amazon-autos.webp',
    highlight: '500K+ daily users',
  },
  {
    title: 'Silent Hill: Ascension',
    description: "Live interactive streaming series where viewers voted on the story. I built the real-time polling and the React overlays for 125K+ people watching at once.",
    tags: ['React', 'AWS', 'DynamoDB', 'WebSockets', 'Lambda', 'Redis'],
    category: 'client',
    logo: '/images/portfolio/silent-hill-logo.webp',
    logoBg: 'radial-gradient(circle at 50% 42%, #182238 0%, #05070d 100%)',
    highlight: 'Emmy Award Winner',
  },
  {
    title: 'Past Lives Makerspace',
    description: 'Open source app that runs a Portland makerspace: memberships, class booking, studio rentals and Stripe billing. I lead the engineering as a volunteer.',
    tags: ['Python', 'Django', 'PostgreSQL', 'Stripe', 'Docker'],
    category: 'app',
    logo: '/images/portfolio/past-lives.png',
    logoBg: '#0a2d4a',
    highlight: 'Open source',
  },
  {
    title: 'Thrasio Brands',
    description: "One platform for 200+ online stores across 800+ domains. I led nine engineers moving acquired brands onto it from WordPress, Shopify and custom PHP.",
    tags: ['Laravel', 'AWS', 'Shopify API'],
    category: 'client',
    logo: '/images/portfolio/thrasio-logo.svg',
    logoBg: '#ffffff',
    highlight: '200+ websites',
  },
  {
    title: 'VNN Platform',
    description: "Athletics platform used by 2,000+ schools. I worked on real-time scoring that handled 50K+ game updates at once.",
    tags: ['Angular', 'React', 'GraphQL', 'TypeScript'],
    category: 'client',
    logo: '/images/portfolio/vnn-logo.png',
    logoBg: 'radial-gradient(circle at 50% 42%, #1c3054 0%, #0a1426 100%)',
    highlight: '2,000+ schools',
  },
  {
    title: 'Parlevel Vending Management',
    description: "Software for 5,000+ vending operators. I built the live transaction monitoring, payment integration and a hybrid mobile app.",
    tags: ['Laravel', 'Vue.js', 'Redis', 'GraphQL', 'Ionic'],
    category: 'client',
    image: '/images/portfolio/parlevel.webp',
    highlight: '5,000+ operators',
  },
  {
    title: 'Bravelets Charity Platform',
    description: "Online store that raised over $3.5 million for charities. I built donation tracking and the partner dashboards.",
    tags: ['PHP', 'Stripe', 'Chart.js'],
    category: 'client',
    logo: '/images/portfolio/bravelets-logo.png',
    logoBg: 'linear-gradient(135deg, #faf9f7 0%, #eeebe6 100%)',
    highlight: '$3.5M+ raised',
  },
];
