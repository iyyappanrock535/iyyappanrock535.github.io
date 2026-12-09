import type { ReactNode } from 'react';
import {
  Monitor, Server, Settings, Database, Cloud, Atom, Zap, Layers, Wind, Hexagon, Route,
  KeyRound, ShieldCheck, Clock, MemoryStick, CreditCard, HardDrive, Workflow, Network,
  User, Save, Bell, CircleCheck, Container, Ship, Radio, Code2, FileCode2, Braces,
} from 'lucide-react';

/*
 * Configuration for the "How I build" section. All examples are
 * illustrative and anonymized: no client endpoints, schemas or data.
 */

export type LayerId = 'frontend' | 'middleware' | 'backend' | 'data' | 'deploy';
export type ServiceId = 'pg' | 'redis' | 'stripe' | 's3' | 'push' | 'ws';
/* Connectors between the four request-processing layers (0: FE-MW, 1: MW-API, 2: API-Data) */
export type Hop = 'req0' | 'req1' | 'req2' | 'res0' | 'res1' | 'res2';

export type Tech = { name: string; icon: ReactNode; service?: ServiceId };

export type Layer = {
  id: LayerId;
  title: string;
  sub: string;
  icon: ReactNode;
  items: Tech[];
  role: string;
};

const i = (Icon: typeof Atom) => <Icon size={17} strokeWidth={2} aria-hidden="true" />;

export const layers: Layer[] = [
  {
    id: 'frontend', title: 'Frontend', sub: 'React + Vite', icon: <Monitor size={20} aria-hidden="true" />,
    items: [
      { name: 'React', icon: i(Atom) },
      { name: 'Vite', icon: i(Zap) },
      { name: 'Redux', icon: i(Layers) },
      { name: 'Tailwind CSS', icon: i(Wind) },
    ],
    role: 'UI, state management and user interaction',
  },
  {
    id: 'middleware', title: 'Middleware', sub: 'Node.js + Express', icon: <Server size={20} aria-hidden="true" />,
    items: [
      { name: 'Node.js', icon: i(Hexagon) },
      { name: 'Express', icon: i(Route) },
      { name: 'Auth and session', icon: i(KeyRound) },
      { name: 'Validation and security', icon: i(ShieldCheck) },
      { name: 'API routing and proxy', icon: i(Network) },
    ],
    role: 'Request handling, authentication and proxy',
  },
  {
    id: 'backend', title: 'Backend services', sub: 'Go · Node.js · Python', icon: <Settings size={20} aria-hidden="true" />,
    items: [
      { name: 'Go services', icon: i(Code2) },
      { name: 'Node.js services', icon: i(Hexagon) },
      { name: 'Python services', icon: i(FileCode2) },
      { name: 'REST and GraphQL APIs', icon: i(Braces) },
      { name: 'Background jobs', icon: i(Clock) },
    ],
    role: 'APIs, business rules and data processing',
  },
  {
    id: 'data', title: 'Database & integrations', sub: 'Data and services', icon: <Database size={20} aria-hidden="true" />,
    items: [
      { name: 'PostgreSQL', icon: i(Database), service: 'pg' },
      { name: 'Redis', icon: i(MemoryStick), service: 'redis' },
      { name: 'Stripe', icon: i(CreditCard), service: 'stripe' },
      { name: 'AWS S3', icon: i(HardDrive), service: 's3' },
      { name: 'WebSocket chat', icon: i(Radio), service: 'ws' },
      { name: 'Push alerts', icon: i(Bell), service: 'push' },
    ],
    role: 'Data, payments, files and real-time updates',
  },
  {
    id: 'deploy', title: 'Cloud & DevOps', sub: 'AWS', icon: <Cloud size={20} aria-hidden="true" />,
    items: [
      { name: 'GitHub Actions, Jenkins', icon: i(Workflow) },
      { name: 'Docker', icon: i(Container) },
      { name: 'Kubernetes', icon: i(Ship) },
      { name: 'AWS EC2, S3, RDS', icon: i(Server) },
    ],
    role: 'CI/CD, containers, orchestration and hosting',
  },
];

export type Step = {
  title: string;
  badge: string;
  text: string;
  icon: ReactNode;
  layers: LayerId[];
  services: ServiceId[];
  hops: Hop[];
};

export const steps: Step[] = [
  {
    title: 'Start the booking', badge: 'React + Vite + Redux', icon: <User size={20} aria-hidden="true" />,
    text: 'The user picks a session and clicks "Book and pay". The frontend validates the input and sends the request.',
    layers: ['frontend'], services: [], hops: ['req0'],
  },
  {
    title: 'Authenticate request', badge: 'Node.js + Express', icon: <ShieldCheck size={20} aria-hidden="true" />,
    text: 'Express reads the session from Redis, checks authentication and forwards the request to the backend API.',
    layers: ['middleware'], services: ['redis'], hops: ['req0', 'req1'],
  },
  {
    title: 'Validate and process', badge: 'Go · Node.js · Python', icon: <Settings size={20} aria-hidden="true" />,
    text: 'Backend services check permissions, availability, pricing and business rules.',
    layers: ['backend'], services: [], hops: ['req1'],
  },
  {
    title: 'Save to database', badge: 'PostgreSQL', icon: <Save size={20} aria-hidden="true" />,
    text: 'The registration and order are saved in PostgreSQL.',
    layers: ['backend', 'data'], services: ['pg'], hops: ['req2'],
  },
  {
    title: 'Process payment', badge: 'Stripe', icon: <CreditCard size={20} aria-hidden="true" />,
    text: 'Stripe takes the payment. Access is checked with role-based access control, and changes are recorded in an audit trail.',
    layers: ['backend', 'data'], services: ['stripe', 'pg'], hops: ['req2', 'res2'],
  },
  {
    title: 'Notify the user', badge: 'Background jobs + push', icon: <Bell size={20} aria-hidden="true" />,
    text: 'Background jobs on Redis handle follow-up work, and the app sends a push notification.',
    layers: ['backend', 'data'], services: ['redis', 'push'], hops: ['req2'],
  },
  {
    title: 'Update the screen', badge: 'React + Redux', icon: <CircleCheck size={20} aria-hidden="true" />,
    text: 'Once the booking is confirmed, Redux updates the state and the user sees the booking details or a clear error.',
    layers: ['frontend'], services: [], hops: ['res0', 'res1', 'res2'],
  },
];

export const values = ['Clean architecture', 'Reliable business logic', 'Secure communication', 'Maintainable code', 'Production-ready'];

export const focus = [
  'Secure and scalable architecture',
  'Clear separation of frontend, middleware and API',
  'Reliable payments and notifications',
  'Containerized deployment with Docker and Kubernetes on AWS',
];
