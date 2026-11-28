export const school = {
  level: 15.88,
  maxLevel: 21,
  commonCore: '100%',
};

export interface FeaturedProject {
  name: string;
  kind: string;
  description: string;
  stack: string[];
  hours: number;
  year: string;
  bonus?: boolean;
  team?: boolean;
  repo?: string;
  /** Slug of a page in src/data/briefs, which makes the card open it. */
  brief?: string;
  wide?: boolean;
}

export const featured: FeaturedProject[] = [
  {
    name: 'ft_transcendence',
    kind: 'Full-stack web app · team of five',
    description:
      'An online Pong platform with live matches, chat channels, direct messages, friends and profiles. I owned the NestJS backend for login with 42, two-factor authentication, real-time chat and notifications.',
    stack: ['NestJS', 'Socket.io', 'PostgreSQL', 'TypeORM', 'OAuth 2.0', '2FA', 'Docker'],
    hours: 245,
    year: '2024',
    team: true,
    brief: 'ft_transcendence',
    wide: true,
  },
  {
    name: 'matcha',
    kind: 'Dating web app · pair project',
    description:
      'A dating platform that matches people by distance, shared interests and popularity, with real-time chat. I built accounts and OAuth sign-in, profiles and location, the chat and the notifications.',
    stack: ['React', 'Express', 'Neo4j', 'Socket.io', 'JWT', 'OAuth'],
    hours: 98,
    year: '2025',
    bonus: true,
    team: true,
    brief: 'matcha',
    repo: 'https://github.com/anastabiti/Matcha-42',
  },
  {
    name: 'Inception-of-Things',
    kind: 'Kubernetes & GitOps',
    description:
      'Kubernetes from the ground up: a K3s server and worker provisioned with Vagrant, three apps routed by host name through an Ingress, then a K3d cluster where Argo CD deploys new versions straight from a Git repository.',
    stack: ['Kubernetes', 'K3s', 'K3d', 'Vagrant', 'Argo CD'],
    hours: 200,
    year: '2025',
    brief: 'inception-of-things',
    repo: 'https://github.com/anastabiti/inception_of-things',
  },
  {
    name: 'cloud-1',
    kind: 'Infrastructure as code',
    description:
      'Two Ansible playbooks deploy a containerized WordPress site to AWS: one creates the EC2 instance, the other installs Docker and starts Nginx with HTTPS, WordPress on PHP-FPM and MariaDB with persistent data.',
    stack: ['Ansible', 'AWS EC2', 'Docker Compose', 'Nginx', 'MariaDB'],
    hours: 100,
    year: '2025',
    team: true,
    brief: 'cloud-1',
  },
  {
    name: 'Inception',
    kind: 'Docker infrastructure',
    description:
      'A small production-style stack built from scratch with Docker Compose: hand-written images for NGINX (TLS only), WordPress with PHP-FPM and MariaDB, on an isolated network with persistent volumes.',
    stack: ['Docker', 'Docker Compose', 'NGINX', 'TLS', 'MariaDB'],
    hours: 150,
    year: '2022',
  },
  {
    name: 'ft_irc',
    kind: 'Network server in C++98 · team of three',
    description:
      'An IRC server that real IRC clients can use: non-blocking sockets with poll(), channels with passwords, private messages and operator commands. I wrote the command layer and the bonus bot.',
    stack: ['C++98', 'TCP sockets', 'poll()', 'IRC protocol'],
    hours: 175,
    year: '2023',
    team: true,
    brief: 'ft_irc',
    repo: 'https://github.com/anastabiti/ft_irc',
  },
  {
    name: 'minishell',
    kind: 'Unix shell in C · team of two',
    description:
      'A bash-like shell in C, built with a partner who wrote the parser. I wrote the execution side: processes, pipes, redirections and heredocs, builtins, exit codes and signal handling.',
    stack: ['C', 'fork / execve', 'pipes', 'signals', 'readline'],
    hours: 210,
    year: '2022',
    team: true,
    brief: 'minishell',
    repo: 'https://github.com/anastabiti/Minishell-atabiti-mkarim',
  },
  {
    name: 'cub3D',
    kind: 'Raycasting engine in C · team of two',
    description:
      'A first-person 3D maze in the style of Wolfenstein 3D, drawn pixel by pixel with MiniLibX. I wrote the raycasting engine: rays, grid intersections, textured walls and the frame loop.',
    stack: ['C', 'Raycasting', 'MiniLibX', 'Trigonometry'],
    hours: 280,
    year: '2022',
    bonus: true,
    team: true,
    brief: 'cub3d',
  },
  {
    name: 'so_long',
    kind: '2D game in C',
    description:
      'My first graphics project: a top-down game where you collect every treasure, then reach the ship to escape. Map validation, sprites and a move counter, drawn with MiniLibX.',
    stack: ['C', 'MiniLibX', 'XPM sprites'],
    hours: 60,
    year: '2022',
    brief: 'so_long',
    repo: 'https://github.com/anastabiti/-so_long-',
  },
  {
    name: 'darkly · snow-crash · UnleashTheBox',
    kind: 'Offensive security · two of three with bonus',
    description:
      'Breaking into deliberately vulnerable systems: auditing a web app from anonymous visitor to administrator, eleven Linux exploitation levels from binary analysis to code injection, and a full machine compromise.',
    stack: ['Web security', 'Privilege escalation', 'Reverse engineering', 'Linux'],
    hours: 392,
    year: '2025 — 2026',
  },
  {
    name: 'Tokenizer',
    kind: 'Smart contract',
    description:
      'TOKI42, a BEP-20 token for a peer-reward system: a Solidity contract built on OpenZeppelin, deployed and verified on the BNB Smart Chain testnet, with the design choices documented.',
    stack: ['Solidity', 'OpenZeppelin', 'BEP-20'],
    hours: 98,
    year: '2025',
    repo: 'https://github.com/anastabiti/Tokenizer',
  },
];

export const areas = ['Web', 'DevOps & systems', 'C & Unix', 'C++', 'Graphics', 'Security', 'More'] as const;

export interface ValidatedProject {
  name: string;
  area: (typeof areas)[number];
  date: string;
  /** Number of 42 projects the line stands for, e.g. the ten C++ modules. */
  count?: number;
  bonus?: boolean;
}

export const validated: ValidatedProject[] = [
  { name: 'ft_transcendence', area: 'Web', date: 'Jan 2024' },
  { name: 'matcha', area: 'Web', date: 'Feb 2025', bonus: true },

  { name: 'Born2beroot', area: 'DevOps & systems', date: 'Dec 2021' },
  { name: 'NetPractice', area: 'DevOps & systems', date: 'Aug 2022' },
  { name: 'Inception', area: 'DevOps & systems', date: 'Dec 2022' },
  { name: 'cloud-1', area: 'DevOps & systems', date: 'Apr 2025' },
  { name: 'Inception-of-Things', area: 'DevOps & systems', date: 'Oct 2025' },

  { name: 'Libft', area: 'C & Unix', date: 'Nov 2021' },
  { name: 'ft_printf', area: 'C & Unix', date: 'Dec 2021' },
  { name: 'get_next_line', area: 'C & Unix', date: 'Dec 2021' },
  { name: 'minitalk', area: 'C & Unix', date: 'Jan 2022' },
  { name: 'push_swap', area: 'C & Unix', date: 'Mar 2022' },
  { name: 'Philosophers', area: 'C & Unix', date: 'May 2022' },
  { name: 'minishell', area: 'C & Unix', date: 'Jul 2022' },

  { name: 'CPP Modules 00 – 09', area: 'C++', date: '2022 – 2023', count: 10 },
  { name: 'ft_irc', area: 'C++', date: 'Mar 2023' },

  { name: 'so_long', area: 'Graphics', date: 'Mar 2022' },
  { name: 'cub3D', area: 'Graphics', date: 'Oct 2022', bonus: true },

  { name: 'darkly', area: 'Security', date: 'Apr 2025', bonus: true },
  { name: 'snow-crash', area: 'Security', date: 'May 2025', bonus: true },
  { name: 'UnleashTheBox', area: 'Security', date: 'Mar 2026' },

  { name: 'Tokenizer', area: 'More', date: 'Sep 2025' },
  { name: 'Python 00', area: 'More', date: 'Jan 2025' },
  { name: 'Mobile 00 – 01', area: 'More', date: '2025 – 2026', count: 2 },
  { name: 'ft_resume', area: 'More', date: 'Sep 2026' },
];

export const projectCount = validated.reduce((total, project) => total + (project.count ?? 1), 0);
export const bonusCount = validated.filter((project) => project.bonus).length;
