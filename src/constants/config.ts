type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks?: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Adhavan T S B — Portfolio",
    fullName: "Adhavan T S B",
    email: "adhavan955@gmail.com",
  },
  hero: {
    name: "Adhavan T S B",
    p: ["Software Engineer", ".NET Full Stack Developer"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `Software Engineer based in Chennai with 2+ years of experience building
      enterprise-grade applications using Angular, TypeScript, C#, ASP.NET Core,
      .NET 8, Microservices, SQL Server and Microsoft Azure. At TechStar Group, I
      develop Carrington, a patient appointment booking system, building Angular
      components, .NET APIs and microservices, authentication, database integrations
      and Azure services. I also work on internal enterprise applications and
      business intelligence solutions with Power Platform. My experience spans REST
      APIs, cloud integrations and AI-powered document processing with FastAPI and
      Azure Form Recognizer.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    // feedbacks section removed — not rendered in app
    works: {
      p: "My work",
      h2: "Projects.",
      content: `A selection of the enterprise applications, cloud APIs and AI-powered
    products I have built. Click the GitHub icon to explore the source code where
    it is publicly available.`,
    },
  },
};
