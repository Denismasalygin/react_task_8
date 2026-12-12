import type { AvailableProject, CvProject } from "./cv-projects.types";

export const AVAILABLE_PROJECTS_MOCK: AvailableProject[] = [
  {
    id: "project-1",
    name: "SaaS Media Platform",
    domain: "IoT (Internet of Things)",
    description:
      "A digital music, podcast, and video service that gives you access to millions of songs and other content from creators all over the world. The user can connect and manage service providers such as Spotify, Apple Music, Tidal and SoundCloud in a few clicks and play content from them.",
    environment: ["React", "TypeScript", "Node.js", "WebGL"],
  },
  {
    id: "project-2",
    name: "Virtual Tours",
    domain: "AR (Augmented Reality)",
    description:
      "The project gives the opportunity to walk by virtual places such as furniture stores, museums, galleries and premises for sale. Users can chat with agents and explore virtual locations.",
    environment: ["Three.js", "WebSockets", "React", "WebGL"],
  },
  {
    id: "project-3",
    name: "Employee Training Platform",
    domain: "HRM (Human Resource Management)",
    description:
      "A gaming platform for training company employees using gamification elements, increasing motivation and learning, providing an interactive and exciting learning experience.",
    environment: ["TypeScript", "CSS3", "Vue"],
  },
];

export const INITIAL_CV_PROJECTS_MOCK: CvProject[] = [
  {
    id: "cv-project-1",
    projectId: "project-1",
    startDate: "2023-08-22",
    endDate: null,
    responsibilities: [
      "Developed and maintained web components for the platform",
      "Integrated Keycloak OAuth SSO login and implementation",
      "Managed IoT devices through wired and wireless connections",
      "Developed and maintained API endpoints",
      "Contributed to the overall architecture and scalability",
    ],
  },
  {
    id: "cv-project-2",
    projectId: "project-2",
    startDate: "2019-02-28",
    endDate: "2023-11-14",
    responsibilities: [
      "Developed and implemented WebSocket features",
      "Optimized performance for 3D inversions and rendering",
      "Contributed to the development and integration",
      "Collaborated with the development team",
      "Gained experience in using WebSockets for real-time communication",
    ],
  },
];
