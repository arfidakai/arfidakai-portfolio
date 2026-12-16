type PortfolioProject = {
  title: string;
  subtitle: string;
  problem: string;
  built: string[];
  image: string;
  imageAlt?: string;
  stack: string[];
  liveUrl?: string;
  github: string;
  category?: string;
};

export const portfolioData = {
  personal: {
    name: "Arfida Nuha Pinata",
    email: "arfidapinata2703@gmail.com",
    location: "Indonesia (GMT+7)",
  },
  hero: {
    badge: "Full-Stack Developer · Remote from Indonesia (GMT+7)",
    title: "I build production web apps, payment flows, and AI features.",
    description:
      "2+ years shipping public platforms, internal dashboards, CMS modules, and Midtrans/Xendit payment integrations with React, Next.js, TypeScript, and Node.js. Comfortable working async and overlapping U.S. or EU hours.",
  },
  navigation: [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ],
  about: {
    label: "About",
    title: "From business requirements to production.",
    paragraphs: [
      "I handle full-stack features end to end—from business requirements and technical implementation through deployment.",
      "My business background, including first place in a West Java Business Plan Competition, helps me understand user and stakeholder needs.",
      "I use AI coding tools every day to ship faster, and I'm comfortable working remotely and asynchronously.",
    ],
    stats: [
      { value: "2+ yrs", label: "Building production web apps" },
      { value: "2", label: "Payment gateways integrated (Midtrans, Xendit)" },
      { value: "3", label: "Live AI & productivity apps" },
    ],
  },
  experience: [
    {
      role: "Full-Stack Developer",
      company: "Agnia Care",
      period: "2025 – Present",
      arrangement: "Remote/Hybrid",
      responsibilities: [
        "Built and maintain the public website, event registration system, and operational dashboards with React, Next.js, and Node.js/Express.",
        "Integrated Midtrans and Xendit payment gateways for secure online donations and real-time transactions.",
        "Built reusable CMS modules so non-technical staff can manage content without developer help.",
        "Translated business requirements into technical solutions and coordinated between stakeholders and engineering.",
      ],
    },
    {
      role: "Web Developer & QA Support",
      company: "Idrisiyyah TV",
      period: "2024 – 2026",
      responsibilities: [
        "Built and maintained student portals, school management systems, and a digital waqf platform.",
        "Developed multi-module CRUD and CMS features across frontend and backend (PHP/CodeIgniter 4, MySQL).",
        "Ran functional testing and QA before each deployment.",
      ],
    },
  ],
  skills: [
    {
      name: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      name: "Backend & APIs",
      items: ["Node.js", "Express.js", "REST APIs", "PHP", "CodeIgniter 4"],
    },
    {
      name: "Databases",
      items: ["PostgreSQL", "MySQL", "Supabase"],
    },
    {
      name: "Integrations",
      items: ["Midtrans", "Xendit", "OpenAI/Gemini/Groq APIs"],
    },
    {
      name: "Tools",
      items: ["Git", "Docker", "Postman", "Vercel", "Figma"],
    },
  ],
  projects: [
    {
      title: "Lecturely",
      subtitle: "AI Lecture Assistant",
      problem:
        "Capturing useful lecture notes can be difficult while students are focused on class.",
      built: [
        "Built an audio recording flow that turns speech into a transcript.",
        "Generated structured lecture summaries with an LLM through Groq API.",
        "Connected Supabase in a Next.js and TypeScript application deployed on Vercel.",
      ],
      image: "/projects/lecturely.png",
      stack: ["Next.js", "TypeScript", "Supabase", "Groq API", "Vercel"],
      liveUrl: "https://lecturely-arfidakai.vercel.app/",
      github: "https://github.com/arfidakai/Lecturely",
    },
    {
      title: "MealPlan",
      subtitle: "Healthy Meal Planner",
      problem:
        "Planning meals around a health goal, daily budget, and food preferences takes effort.",
      built: [
        "Created an onboarding stepper with real-time BMI calculation and lose, gain, or maintain goals.",
        "Added daily meal budgets, macro-category preferences, and custom foods through a REST API.",
        "Built a personalized Smart Tips module.",
      ],
      image: "/projects/mealplan.png",
      stack: ["Next.js App Router", "TypeScript", "REST API", "Vercel"],
      liveUrl: "https://meal-plan-pi.vercel.app/",
      github: "https://github.com/arfidakai/meal-plan",
    },
    {
      title: "Kaizen",
      subtitle: "Habit & Growth Tracker",
      problem:
        "Building consistent habits benefits from a simple way to track progress and reflect.",
      built: [
        "Built habit tracking for daily routines.",
        "Added daily reflections and visualizations of consistency.",
      ],
      image: "/projects/kaizen.png",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      liveUrl: "https://kaizen-ten.vercel.app/",
      github: "https://github.com/arfidakai/kaizen",
    },
    {
      title: "Moodly",
      subtitle: "Mood Journal",
      problem:
        "Daily mood tracking needs a simple place to capture reflections and notice patterns.",
      built: [
        "Built a daily mood logging and journaling experience.",
        "Added streak tracking and visual emotional-pattern tracking.",
      ],
      image: "/projects/moodly.png",
      stack: ["React", "Tailwind CSS", "Chart.js"],
      liveUrl: "https://arfidakai.github.io/moodly/",
      github: "https://github.com/arfidakai/moodly",
    },
    {
      title: "Rapihin.ai",
      subtitle: "Automated Thesis Formatter",
      category: "Hackathon prototype · In progress",
      problem:
        "Formatting a thesis manually to match university guidelines is repetitive and time-consuming.",
      built: [
        "Built document upload and formatting for .doc/.docx files using national, ITB, UI, and UGM guidelines.",
        "Added JWT registration and login with formatting history.",
        "Built with React 19 and Vite, FastAPI (Python), and python-docx.",
      ],
      image: "/images/rapihin.png",
      imageAlt: "Rapihin.ai screenshot",
      stack: ["React 19", "Vite", "FastAPI", "Python", "python-docx"],
      github: "https://github.com/arfidakai/Rapihin.ai",
    },
  ] as PortfolioProject[],
  contact: {
    label: "Get in Touch",
    title: "Open to remote opportunities.",
    description:
      "Open to remote full-time, contract, and internship roles. Based in Indonesia (GMT+7), English: professional working proficiency. I usually reply within 24 hours.",
    email: "arfidapinata2703@gmail.com",
    socials: [
      { platform: "LinkedIn", url: "https://linkedin.com/in/arfidanuhapinata" },
      { platform: "GitHub", url: "https://github.com/arfidakai" },
    ],
  },
};
