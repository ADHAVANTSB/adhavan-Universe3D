import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  python,
  git,
  techstar,
  palgenie,
  angular,
  csharp,
  dotnet,
  sqlserver,
  azure,
  fastapi,
  rxjs,
  powerbi,
  nexusai,
  coderise,
  sentinel,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full Stack Engineer",
    icon: web,
  },
  {
    title: "Angular & TypeScript",
    icon: mobile,
  },
  {
    title: "Backend & APIs",
    icon: backend,
  },
  {
    title: "Cloud & Azure",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "C#",
    icon: csharp,
  },
  {
    name: ".NET 8",
    icon: dotnet,
  },
  {
    name: "Angular",
    icon: angular,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "SQL Server",
    icon: sqlserver,
  },
  {
    name: "Azure",
    icon: azure,
  },
  {
    name: "FastAPI",
    icon: fastapi,
  },
  {
    name: "Power BI",
    icon: powerbi,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "RxJS",
    icon: rxjs,
  },
];

const experiences: TExperience[] = [
  {
    title: "Software Engineer (.NET Full Stack Developer)",
    companyName: "TechStar Group",
    icon: techstar,
    iconBg: "#FFFFFF",
    date: "Dec 2024 - Present",
    companyLink: "https://www.techstargroup.com",
    points: [
      "Developing Carrington, a patient appointment booking system, with Angular and TypeScript components backed by C#, ASP.NET Core, .NET 8, Entity Framework Core and SQL Server.",
      "Building secure REST APIs and microservices with authentication, database integrations and Azure services for enterprise healthcare workflows.",
      "Also supporting internal enterprise applications and business intelligence solutions using Power BI, Power Apps and Power Automate.",
    ],
  },
  {
    title: "GenAI Trainee",
    companyName: "PALGenie Technologies",
    icon: palgenie,
    iconBg: "#FFFFFF",
    date: "May 2024 - Nov 2024",
    companyLink: "https://www.linkedin.com/in/adhavan-tsb",
    points: [
      "Built a Dashboard Authentication API to secure access to internal analytics dashboards.",
      "Developed a Document Extraction API using Python, FastAPI and Azure Form Recognizer to extract structured data from business documents.",
      "Collaborated on AI data extraction workflows and API integration for document processing use cases.",
    ],
  },
];

const projects: TProject[] = [
  {
    name: "Carrington — Patient Appointment Booking",
    description:
      "Enterprise healthcare appointment booking system developed at TechStar Group. Built Angular components and .NET APIs for provider search, scheduling and secure authentication, with SQL Server data storage and Azure integrations for production workflows.",
    tags: [
      {
        name: "angular",
        color: "blue-text-gradient",
      },
      {
        name: ".net 8",
        color: "green-text-gradient",
      },
      {
        name: "azure",
        color: "pink-text-gradient",
      },
    ],
    image: nexusai,
    sourceCodeLink: "https://github.com/ADHAVANTSB",
  },
  {
    name: "Aval — Tamil & English Voice Assistant",
    description:
      "Voice assistant that listens, understands and responds in Tamil and English. Built with TypeScript and speech recognition, text-to-speech and conversational AI to support natural bilingual interactions.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "speech-ai",
        color: "green-text-gradient",
      },
      {
        name: "tamil-english",
        color: "pink-text-gradient",
      },
    ],
    image: coderise,
    sourceCodeLink: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
  },
  {
    name: "Document Extraction API",
    description:
      "Python and FastAPI service that uses Azure Form Recognizer to extract structured data from business documents, returning clean, validated fields for downstream automation and analytics workflows.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "fastapi",
        color: "green-text-gradient",
      },
      {
        name: "azure-form-recognizer",
        color: "pink-text-gradient",
      },
    ],
    image: sentinel,
    sourceCodeLink: "https://github.com/ADHAVANTSB",
  },
];

// Testimonials section intentionally left empty — not rendered in app
const testimonials: TTestimonial[] = [];

export { services, technologies, experiences, testimonials, projects };
