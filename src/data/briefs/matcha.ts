import type { ProjectBrief } from './index';
import discover from '../../assets/briefs/matcha/discover.webp';
import profile from '../../assets/briefs/matcha/profile.webp';
import filters from '../../assets/briefs/matcha/filters.webp';
import setup from '../../assets/briefs/matcha/setup.webp';
import login from '../../assets/briefs/matcha/login.webp';
import signup from '../../assets/briefs/matcha/signup.webp';

export const matcha: ProjectBrief = {
  slug: 'matcha',
  title: 'matcha',
  lead: 'A dating web app built with a teammate at 42 Paris. People find matches by distance, shared interests and popularity, then chat in real time. I built accounts and sign-in, profiles and location, the chat and the notifications.',
  meta: [
    { label: 'My role', value: 'Full-stack: auth, profiles, chat' },
    { label: 'Team', value: '2 developers' },
    { label: 'Timeline', value: 'Jan — Feb 2025' },
    { label: 'Result', value: 'Passed with bonus · 98 h' },
  ],
  shots: [
    { src: discover, alt: 'A suggested profile with distance, interests and a like button' },
    { src: profile, alt: 'A user profile with photos, details, biography and interests' },
    { src: filters, alt: 'Filters for age, fame rating, distance and common tags' },
    { src: setup, alt: 'Profile setup: gender, biography, interests, photos and location' },
    { src: login, alt: 'Login page with Discord, Google and 42 sign-in buttons' },
    { src: signup, alt: 'Sign-up form' },
  ],

  overview: [
    'matcha is the 42 web project about building a dating site. The subject bans ORMs, validation libraries and ready-made user account managers, so the queries, the validation and the account logic are all written by hand.',
    'The app covers sign-up with email verification, profiles with photos and interests, GPS location, suggestions sorted by distance, common interests and fame rating, likes and matches, blocking and reporting, real-time chat and notifications.',
  ],
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Material UI', 'Express', 'Socket.io', 'Neo4j', 'Docker'],

  contribution:
    'I wrote more than 200 of the 238 commits, full stack for my features, from the Cypher queries to the React screens. My teammate built browsing and the matching logic.',
  parts: [
    {
      title: 'Accounts & security',
      text: 'Registration, login and account recovery, written without a user account library.',
      points: [
        'Passwords hashed with Argon2, and accounts verified through a one-time link sent by email before the first login',
        'The session is a JWT in an httpOnly, SameSite=Strict cookie that lasts one hour',
        'Password reset through a 10-minute signed link; email changes need the password and are confirmed on the new address',
      ],
    },
    {
      title: 'Sign in with Google, Discord or 42',
      text: 'OAuth sign-in with three providers, built with Passport.',
      points: [
        'New users are created on their first sign-in',
        'Every provider ends with the same session cookie as a regular login',
        'Users are sent to the setup step until their profile is complete, then to Discover',
      ],
    },
    {
      title: 'Profiles, photos & location',
      text: 'Everything a profile needs before it can be matched.',
      points: [
        'A setup step that must be completed first: gender, preferences, biography, interests and photos',
        'Interests stored as shared tag nodes in the graph, so people with the same interest point to the same node',
        'Photos limited to JPEG or PNG under 5 MB and stored on Cloudinary',
        'GPS position reverse-geocoded with OpenStreetMap and saved as a Neo4j spatial point, with an IP-based fallback when the user refuses GPS',
      ],
    },
    {
      title: 'Real-time chat',
      text: 'Socket.io messaging between people who matched.',
      points: [
        'Socket connections are authenticated with the session cookie on the handshake, and each user has a personal room',
        'Only matched users can write to each other, and messages are limited to 300 characters',
        'Messages are stored in the graph as sender → message → receiver and pushed to both users at once',
      ],
    },
    {
      title: 'Notifications',
      text: 'Live alerts that are also kept for later.',
      points: [
        'New messages, likes and unlikes create a notification for the other user',
        'Notifications are stored as graph nodes and pushed live through Socket.io',
        'Endpoints to list them, dismiss one, or clear them all',
      ],
    },
    {
      title: 'Graph database & validation',
      text: 'Neo4j with hand-written Cypher, and my own input validation.',
      points: [
        'Every query written in Cypher with the official driver, no ORM, as the subject requires',
        'A seed script that uses Faker to create 500 realistic profiles with interests, photos and locations',
        'My own validators for passwords, emails, usernames, names, age, biography and interests, replacing express-validator',
      ],
    },
  ],

  flow: {
    title: 'How a message travels',
    steps: [
      { title: 'Send', text: 'The client emits the message on its socket, already authenticated by the session cookie.' },
      { title: 'Check', text: 'The server rejects empty or overlong messages and checks that the two users matched.' },
      { title: 'Store', text: 'The message becomes a node linked to the sender and the receiver in Neo4j.' },
      { title: 'Deliver', text: 'It is pushed to both users’ rooms, so every open tab updates instantly.' },
      { title: 'Notify', text: 'A notification is saved for the receiver and pushed to them live.' },
    ],
  },

  myStack: [
    'Node.js',
    'Express',
    'TypeScript',
    'Neo4j (Cypher)',
    'Socket.io',
    'React',
    'Tailwind CSS',
    'JWT',
    'Argon2',
    'Passport (OAuth)',
    'Nodemailer',
    'Cloudinary',
    'Docker',
  ],
  code: [{ label: 'View the code', href: 'https://github.com/anastabiti/Matcha-42' }],
};
