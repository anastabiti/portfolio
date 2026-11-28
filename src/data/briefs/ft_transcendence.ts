import type { ProjectBrief } from './index';

export const ftTranscendence: ProjectBrief = {
  slug: 'ft_transcendence',
  title: 'ft_transcendence',
  lead: 'An online Pong platform built by a team of five at 1337. I owned the backend for authentication, real-time chat and notifications.',
  meta: [
    { label: 'My role', value: 'Backend: auth, chat, real-time' },
    { label: 'Team', value: '5 developers' },
    { label: 'Timeline', value: 'Aug 2023 — Jan 2024' },
    { label: 'Workload', value: '245 h' },
  ],

  overview: [
    'ft_transcendence is the final project of the 42 common core: a full-stack web application built as a team, with a lot of freedom in the design as long as the subject’s rules are met.',
    'We built an online Pong platform with live matches and game invites, public, private and password-protected chat channels with admins, bans and mutes, direct messages, friends, profiles with match history and a ranking, login with 42 and two-factor authentication.',
  ],
  teamStack: ['Next.js', 'React', 'Tailwind CSS', 'NestJS', 'TypeScript', 'Socket.io', 'PostgreSQL', 'TypeORM', 'Docker'],

  contribution:
    'I was the main contributor, with more than 500 commits, and wrote the auth, users, friends and chat modules of the NestJS backend.',
  parts: [
    {
      title: 'Login with 42',
      text: 'The OAuth 2.0 authorization-code flow against the 42 API, written by hand.',
      points: [
        'The code is exchanged for an access token on the server, then the 42 profile is fetched and the account created on first login',
        'The session is a JWT in an httpOnly cookie, out of reach of page scripts',
        'Logout clears the cookie, sets the user offline and drops their tracked sockets',
      ],
    },
    {
      title: 'Two-factor authentication',
      text: 'Time-based one-time codes that work with any authenticator app.',
      points: [
        'Secrets generated and codes verified with otplib',
        'Secrets encrypted at rest with Cryptr (AES-256-GCM), never stored in plain text',
        'Turning 2FA on or off needs a valid code, and until the second step passes, every route and socket refuses the session',
      ],
    },
    {
      title: 'One guard for HTTP and WebSockets',
      text: 'A single NestJS guard protects REST endpoints and Socket.io events with the same rules.',
      points: [
        'Reads the JWT from the cookie on API requests and on the socket handshake',
        'Loads the user, enforces the 2FA step and attaches the user to the request',
        'Socket errors go through a dedicated exception filter instead of breaking the connection',
      ],
    },
    {
      title: 'Real-time direct messages',
      text: 'A Socket.io gateway in NestJS, with every message stored in PostgreSQL.',
      points: [
        'Each user joins a personal room, so a message reaches every tab they have open',
        'Messages are validated (1 to 500 characters), checked against blocks, saved with TypeORM, then pushed to both sides',
        'REST endpoints for the conversation list and for each conversation’s history, in order',
      ],
    },
    {
      title: 'Presence & notifications',
      text: 'Live online status, and events pushed to the right user.',
      points: [
        'Status tracked per socket: online while at least one tab is connected, offline when the last one closes',
        'A shared emitter gateway any module can use to notify a user; the channel features reuse it',
        'Friend requests notified in real time when they are sent, accepted or cancelled',
      ],
    },
    {
      title: 'Accounts, profiles & friends',
      text: 'Registration and everything around the user.',
      points: [
        'Account created from the 42 profile, then a setup step for nickname, display name and avatar',
        'Server-side validation with class-validator DTOs; avatars limited to JPEG or PNG under a size cap, stored on the ImageKit CDN',
        'Friends (send, accept, reject, cancel, unfriend) and blocking, which also hides direct messages both ways',
      ],
    },
  ],

  flow: {
    title: 'Login flow',
    steps: [
      { title: 'Sign in with 42', text: 'The backend redirects to the 42 intranet, where the user approves access.' },
      { title: 'Callback', text: 'The authorization code is exchanged for an access token and the 42 profile is fetched.' },
      { title: 'Account', text: 'New users are created and sent to the setup page; returning users are loaded.' },
      { title: 'Session', text: 'A signed JWT is set as an httpOnly cookie, valid for 10 hours.' },
      { title: 'Second factor', text: 'If 2FA is on, the session stays locked until a valid code is entered.' },
      { title: 'Signed in', text: 'From then on, the same guard checks every API call and socket connection.' },
    ],
  },

  myStack: [
    'NestJS',
    'TypeScript',
    'Socket.io',
    'PostgreSQL',
    'TypeORM',
    'JWT',
    'OAuth 2.0',
    'otplib (TOTP)',
    'Cryptr',
    'class-validator',
    'ImageKit',
  ],
  codeNote: 'The code lives in a private team repository. I’m happy to walk through it in an interview.',
};
