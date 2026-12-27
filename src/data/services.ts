export interface Service {
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export const services: Service[] = [
  {
    title: 'Backend',
    description: 'APIs, queues and data models that hold up under real traffic, with the tests to prove it.',
    icon: 'server',
    tags: ['Laravel', 'PHP', 'Node.js', 'Python', 'Django', 'GraphQL'],
  },
  {
    title: 'Frontend',
    description: 'Interfaces that stay fast and make sense, from dashboards to live overlays.',
    icon: 'layout',
    tags: ['TypeScript', 'React', 'Vue', 'Angular', 'Tailwind'],
  },
  {
    title: 'Real time',
    description: 'Voting, scoring and monitoring for audiences that all show up at the same moment.',
    icon: 'radio',
    tags: ['WebSockets', 'Redis', 'SQS', 'DynamoDB'],
  },
  {
    title: 'Cloud and delivery',
    description: 'Infrastructure as code, automated deploys, and monitoring that tells you before users do.',
    icon: 'cloud',
    tags: ['AWS', 'Lambda', 'Terraform', 'Docker', 'CI/CD', 'Datadog'],
  },
  {
    title: 'AI engineering',
    description: 'Agent workflows and tool integrations that take real work off a team, with a person still responsible for the result.',
    icon: 'cpu',
    tags: ['Model Context Protocol', 'Agent workflows', 'LLM integrations'],
  },
  {
    title: 'Data',
    description: 'Schemas, migrations and queries. At Parlevel I cut API response times by 40% by fixing the queries.',
    icon: 'bar-chart',
    tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB'],
  },
];
