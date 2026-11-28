export interface Job {
  role: string;
  company: string;
  context: string;
  period: string;
  duration?: string;
  points: string[];
  stack: string[];
}

export const experience: Job[] = [
  {
    role: 'Independent mobile developer',
    company: 'TAB Labs',
    context: 'My own app studio on Google Play · Remote',
    period: '2026 — Present',
    points: [
      'Design, build and publish Android apps and games with Flutter, from the first prototype to the Google Play release and regular updates.',
      'Own the whole product: UX and branding, native Android code in Kotlin and C++, in-app purchases and ads, store listings in up to 20 languages, privacy and Play policy compliance.',
      'Ship through Play Console testing tracks, with unit tests and release-build smoke tests before every upload.',
    ],
    stack: ['Flutter', 'Dart', 'Kotlin', 'C++', 'Play Billing', 'AdMob', 'Play Console'],
  },
  {
    role: 'Full-stack developer intern',
    company: 'LeanUp Engineering',
    context: 'Fleet management platform',
    period: 'Jun — Dec 2024',
    duration: '6 months',
    points: [
      'Designed and built a backend API with Django and MySQL for a fleet management system.',
      'Developed a dynamic web interface with Next.js.',
      'Containerized the application with Docker.',
      'Set up real-time performance monitoring with Prometheus and Grafana.',
      'Implemented Django authentication and secured user input.',
      'Worked in an Agile team and delivered on schedule.',
    ],
    stack: ['Python', 'Django', 'MySQL', 'Next.js', 'Docker', 'Prometheus', 'Grafana'],
  },
];
