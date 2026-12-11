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
      icon: "Code",
      color: "from-blue-500 to-indigo-600",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      name: "Backend & APIs",
      icon: "Server",
      color: "from-green-500 to-emerald-600",
      items: ["Node.js", "Express.js", "REST APIs", "PHP", "CodeIgniter 4"],
    },
    {
      name: "Databases",
      icon: "Database",
      color: "from-purple-500 to-pink-600",
      items: ["PostgreSQL", "MySQL", "Supabase"],
    },
    {
      name: "Integrations",
      icon: "Plug",
      color: "from-amber-500 to-orange-500",
      items: ["Midtrans", "Xendit", "OpenAI/Gemini/Groq APIs"],
    },
    {
      name: "Tools",
      icon: "Wrench",
      color: "from-cyan-500 to-teal-500",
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
      image: "/projects/lecturely.svg",
      stack: ["Next.js", "TypeScript", "Supabase", "Groq API", "Vercel"],
      link: "https://lecturely-arfidakai.vercel.app/",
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
      image: "/projects/mealplan.svg",
      stack: ["Next.js App Router", "TypeScript", "REST API", "Vercel"],
      link: "https://meal-plan-pi.vercel.app/",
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
      image: "/projects/kaizen.svg",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      link: "https://kaizen-ten.vercel.app/",
      github: "https://github.com/arfidakai/kaizen",
    },
    {
      title: "Rapihin.ai",
      subtitle: "Automated Thesis Formatter",
      category: "Hackathon",
      problem:
        "Formatting a thesis manually to match university guidelines is repetitive and time-consuming.",
      built: [
        "Built document upload and formatting for .doc/.docx files using national, ITB, UI, and UGM guidelines.",
        "Added JWT registration and login with formatting history.",
        "Built with React 19 and Vite, FastAPI (Python), and python-docx.",
      ],
      image: "/projects/rapihin-ai.svg",
      stack: ["React 19", "Vite", "FastAPI", "Python", "python-docx"],
      link: null,
      github: "https://github.com/arfidakai/Rapihin.ai",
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
      image: "/projects/moodly.svg",
      stack: ["React", "Tailwind CSS", "Chart.js"],
      link: "https://arfidakai.github.io/moodly/",
      github: "https://github.com/arfidakai/moodly",
    },
  ],
  contact: {
    label: "Get in Touch",
    title: "Open to remote opportunities.",
    description:
      "Open to remote full-time, contract, and internship roles. Based in Indonesia (GMT+7), English: professional working proficiency. I usually reply within 24 hours.",
    email: "arfidapinata2703@gmail.com",
    socials: [
      { platform: "LinkedIn", url: "https://linkedin.com/in/arfidapinata" },
      { platform: "GitHub", url: "https://github.com/arfidakai" },
    ],
  },
};
