import { file, repo, type Project } from './types';

export const campusride: Project = {
  slug: 'campusride',
  name: 'CampusRide',
  kind: 'Campus mobility',
  year: '2026',
  categories: ['Artificial Intelligence', 'Full Stack', 'Team Builds'],
  projectType: 'Team project, built for educational and hackathon purposes',
  tagline: 'Built for students.',
  summary: 'A ride-sharing platform for college students to find, offer and share rides within the campus community.',
  blurb: 'Find, offer and split rides within a college community, on a live map.',
  tags: ['React', 'TanStack Start', 'MapLibre', 'Gemini'],
  tone: 'paper',
  status: 'A prototype: ride data lives in the browser, and one-time codes and SOS alerts are held in server memory.',
  repos: [{ label: 'Campus-carpool', url: repo('Campus-carpool') }, { label: 'Team history', url: repo('campus-ride') }],
  docs: [{ label: 'README', url: file('Campus-carpool', 'README.md') }],
  problem: {
    lead: 'Getting to class affordably, with people you can trust.',
    body: ['Students often struggle to find affordable and trustworthy transport for daily commutes.'],
    who: 'College students who commute to campus.',
    gaps: '[Describe why existing options (autos, cabs, group chats) fall short for the students you had in mind]',
  },
  why: 'To create a ride network exclusively for college students that makes commuting safer, cheaper and more convenient.',
  research: { known: ['The README lists what the team wanted next: in-app messaging, reminders, verified profiles, digital payments and more campuses.'], supply: '[Describe what the team learned about how students commute, and the ideas you set aside]' },
  solution: {
    vision: 'A ride network meant for one campus community, where fares are shared and riders are verified.',
    how: [
      'A student confirms their email with a one-time code.',
      'Drivers offer a ride; riders search with location autocomplete and see it on a live map.',
      'The road distance sets a fare that is split per seat.',
      'A timetable can be uploaded so that class timings can inform ride suggestions.',
    ],
    distinct: [
      { title: 'Timetable-aware', text: 'Gemini reads an uploaded timetable image or PDF into class sessions.' },
      { title: 'Visible savings', text: 'Money and estimated CO2 saved by sharing are worked out from distance.' },
    ],
  },
  features: [
    { title: 'Offer and find rides', text: 'With vehicle registration checks and a split fare per seat.' },
    { title: 'Maps and places', text: 'MapLibre maps, Photon location search with a Nominatim fallback, and road routing.' },
    { title: 'Email verification', text: 'A one-time code by email that expires after five minutes, with a resend wait and limited attempts.' },
    { title: 'Timetable reading', text: 'Class timings extracted from an uploaded file.' },
    { title: 'Emergency SOS', text: 'Sends the rider’s position to a server function that records the alert.' },
    { title: 'Impact and reminders', text: 'Savings figures and ride reminders kept in the browser.' },
  ],
  architecture: {
    intro: 'A TanStack Start application: React in the browser, with server functions for the work that needs secrets. Ride and profile data sit behind a small storage interface that currently writes to the browser.',
    tiers: [
      { label: 'Client', nodes: [{ name: 'React app', detail: 'TanStack Router, Tailwind CSS, shadcn/ui' }, { name: 'MapLibre map' }, { name: 'Browser storage', detail: 'Rides, profile, reminders' }], via: 'Server functions' },
      { label: 'Server', nodes: [{ name: 'One-time codes', detail: 'Hashed, in memory' }, { name: 'Timetable analysis' }, { name: 'SOS log', detail: 'In memory' }], via: 'External requests' },
      { label: 'Services', nodes: [{ name: 'SMTP', detail: 'Through Nodemailer' }, { name: 'Gemini 2.5 Flash' }, { name: 'Photon and Nominatim' }, { name: 'OpenRouteService and OSRM' }] },
    ],
    flows: [
      { title: 'Pricing a ride', steps: ['Pick two places', 'Request the road distance', 'Fall back to a straight-line estimate if that fails', 'Base fare plus a rate per kilometre', 'Split across seats'] },
      { title: 'Verifying an email', steps: ['Enter address', 'Create a six-digit code', 'Store its hash with an expiry', 'Send by email', 'Compare on entry'] },
    ],
  },
  stack: [
    { role: 'Frontend', items: 'React, TypeScript, TanStack Start and Router, Tailwind CSS, shadcn/ui, Recharts' },
    { role: 'Backend', items: 'TanStack Start server functions' },
    { role: 'Data', items: 'Browser localStorage behind a repository interface' },
    { role: 'AI', items: 'Gemini 2.5 Flash for timetable extraction' },
    { role: 'APIs and integrations', items: 'MapLibre GL, Photon, Nominatim, OpenRouteService, OSRM, Nodemailer' },
    { role: 'Development', items: 'Vite with the Lovable TanStack configuration, Bun or npm, Zod, ESLint, Prettier' },
  ],
  role: {
    summary: 'A team of four built CampusRide. In the team repository, my commits added offering and finding rides, and location search with autocomplete.',
    points: ['The location work added an autocomplete component and a Photon search module.'],
    supply: '[Add anything else you owned that the commit history does not show]',
  },
  challenges: {
    items: [
      { title: 'Places people can actually find', challenge: 'A free-text address is not a point on a map.', approach: 'Autocomplete queries Photon as the rider types, keeps results in India, and falls back to Nominatim.' },
      { title: 'Routing that can fail', challenge: 'Public routing services are not always reachable.', approach: 'Road distance is requested first, with a straight-line calculation as the fallback.' },
      { title: 'A database later', challenge: 'A prototype needs data now without deciding on a database.', approach: 'Profiles go through an asynchronous repository interface, so a real database can replace browser storage.' },
    ],
    supply: '[In your words: the hardest part of your own work on CampusRide]',
  },
  outcomes: {
    verified: ['The team repository’s history shows the work merged through pull requests.', 'The deployment address listed on the repository returned “not found” when checked in December 2026.'],
    supply: ['[Add the hackathon’s name and result, if you want it shown]', '[Add a working live link once redeployed]'],
  },
  learnings: '[What working on CampusRide taught you]',
  shots: [],
};
