import { Project } from "@/types/index";

export const projects: Project[] = [
  {
    title: "AgriSense",
    description:
      "Farmers struggle with unpredictable crop yields. AgriSense provides an AI platform to monitor soil health and predict optimal harvest times using real-time IoT data.",
    technologies: ["React", "Node.js", "MongoDB", "Python", "Flask"],
    githubLink: "https://github.com/Preetivaza/AgriSense",
    demoLink: "#",
    image: "/projects/agrisense.png",
  },
  {
    title: "Sadak Suraksha",
    description:
      "Delayed emergency responses cause fatal delays on roads. This system centralizes accident reporting and congestion data to speed up rescue operations during critical hours.",
    technologies: ["Next.js", "Tailwind CSS", "Firebase", "Maps API"],
    githubLink: "https://github.com/Preetivaza/CVMU_HACKATHON",
    demoLink: "#",
    image: "/projects/sadak-suraksha.png",
  },
  {
    title: "DDANS - Disaster Duty",
    description:
      "Manual coordination during disasters is chaotic and inefficient. DDANS automates personnel scheduling and resource allocation to ensure 24/7 disaster readiness.",
    technologies: ["React", "Express", "PostgreSQL", "Redux"],
    githubLink: "https://github.com/Preetivaza/DDANS",
    demoLink: "#",
    image: "/projects/ddans.png",
  },
  {
    title: "GearGuard Maintenance",
    description:
      "Industrial downtime costs millions due to reactive repairs. GearGuard offers predictive alerts and automated service schedules to keep machinery running smoothly.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Prisma"],
    githubLink: "https://github.com/Preetivaza/GearGuard",
    demoLink: "#",
    image: "/projects/gearguard.png",
  },
];
