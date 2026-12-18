export const site = {
  name: "Alizah Nasir",
  shortName: "ALIZAH",
  title: "Alizah Nasir | CS Student, UI/UX & Graphic Designer",
  description:
    "Portfolio of Alizah Nasir, BS Computer Science student at MAJU. Freelances in UI/UX and graphics, experiments in software, and is preparing for ICPC (International Collegiate Programming Contest) and GSoC (Google Summer of Code).",
  university: "Mohammad Ali Jinnah University (MAJU)",
  positioning: "CS STUDENT. DESIGNER. EXPERIMENTING.",
  tagline:
    "CS student. UI/UX & graphics freelance. Experimenting in software.",
  about: "",
  aboutExtended: [
    "I’m a Computer Science student at MAJU, currently somewhere between writing code, designing things, and trying to understand what I can actually build with both.",
    "Most of my learning happens through projects. I like taking an idea, messing around with it, breaking things, and eventually getting it to work. I’ve worked on web and software projects, while design has been a big part of how I approach the things I build.",
    "Right now, I’m going back to the fundamentals. I’m preparing for ICPC (International Collegiate Programming Contest), exploring GSoC (Google Summer of Code) and open source, and spending more time on algorithms, data structures, and problem-solving. On the side, I’ve started exploring AI and machine learning because I want to understand what’s happening beyond just using AI tools.",
    "I’m still figuring out exactly where I want to take all of this, but I know I want to keep building.",
  ],
  aboutSupport: "I like figuring out how things work.",
  contactLine:
    "Got a design brief, collab, or opportunity? Say hi.",
  links: {
    linkedin: "https://www.linkedin.com/in/alizahnasir",
    github: "https://github.com/alizahnasir",
    instagram: "https://www.instagram.com/alizahnasir_/",
    email: "alizahnasir1@gmail.com",
  },
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#design", label: "Graphics" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
] as const;

export const heroStatus = [
  { label: "Open to opportunities", tone: "live" as const },
  { label: "Karachi, Pakistan", tone: "place" as const },
] as const;

export const heroIndicators = [
  {
    label: "BS COMPUTER SCIENCE",
    detail: "MAJU",
  },
  {
    label: "EXPERIMENTING",
    detail: "Web / Software / Technical Projects",
  },
  {
    label: "FREELANCE",
    detail: "UI/UX · Graphic Design",
  },
  {
    label: "LEADERSHIP",
    detail: "Community & Event Experience",
  },
] as const;

export const aboutFacts = [
  { label: "Studying", value: "BS Computer Science · MAJU" },
  { label: "Building", value: "Web & Software Projects" },
  { label: "Stack", value: "Python · C++ · JavaScript" },
  { label: "Exploring", value: "AI / Machine Learning" },
  {
    label: "Currently",
    value:
      "ICPC (International Collegiate Programming Contest) · GSoC (Google Summer of Code)",
  },
  { label: "Creative", value: "UI/UX · Graphic Design" },
  { label: "Leadership", value: "Events · Community Initiatives" },
] as const;

export const exploringNow = [
  {
    title: "Getting Better at the Basics",
    detail:
      "ICPC (International Collegiate Programming Contest) prep, algorithms, data structures, and a lot of problem-solving.",
  },
  {
    title: "Looking Into Open Source",
    detail:
      "Exploring GSoC (Google Summer of Code), getting comfortable with Git, and learning how real codebases are put together.",
  },
  {
    title: "Going Down the AI/ML Rabbit Hole",
    detail:
      "Learning the fundamentals and experimenting with AI/ML on the side.",
  },
  {
    title: "Still Building Things",
    detail:
      "Web projects, software experiments, and design work, mostly because I like seeing an idea become something real.",
  },
] as const;

export type SkillLevel = "can-use" | "studying" | "exploring";

export const skillLevelLegend = [
  {
    id: "can-use" as const,
    label: "Can use",
    detail: "Used it myself in projects or coursework.",
  },
  {
    id: "studying" as const,
    label: "Studying",
    detail: "Actively learning through classes or practice.",
  },
  {
    id: "exploring" as const,
    label: "Exploring",
    detail: "Trying it out. Not independent proficiency yet.",
  },
] as const;

export const projects = [
  {
    id: "fuelguard",
    number: "01",
    title: "FuelGuard",
    tagline: "Measure Every Drop. Trust Every Fill.",
    summary:
      "A product story about trust at the pump. It turns a familiar Pakistani frustration into a clear hardware and app concept people can understand in one scroll.",
    problem:
      "Filling up should be simple, but many drivers leave the pump unsure whether they got what they paid for. Without an independent reading, short-filling stays invisible, and that quiet doubt adds up for daily commuters and anyone running vehicles for work.",
    approach:
      "We treated FuelGuard less like a gadget brochure and more like a proof story: show the pain first, then how a sensor at the tank can check the pump in real time, alert on mismatches, and keep a digital receipt. The landing walks that path so the idea feels useful before it feels technical.",
    built:
      "A dark, motion-led Next.js site with product presence, a clear how-it-works flow, and phone mockups for pairing, live liter tracking, fraud alerts, receipts, and fill history, plus waitlist CTAs that match a real go-to-market narrative.",
    learning:
      "I learned that strong product work is storytelling with constraints: make a complex idea feel honest, visual, and worth believing, without pretending the hardware is already in every car.",
    tech: ["Next.js", "React", "Three.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    collaborators: [
      "Alizah Nasir",
      "Zehra Batool",
      "Umama Ahmed",
      "Nigam Siddiqui",
    ],
    category: "Product landing · Entrepreneurship",
    accent: "#00FF88",
    cover: "/projects/fuelguard/cover.png",
    images: [
      "/projects/fuelguard/cover.png",
      "/projects/fuelguard/ss-1.png",
    ],
    links: {
      demo: "https://fuelguard-landing.vercel.app",
      github: "",
    },
  },
  {
    id: "wallet",
    number: "02",
    title: "Wallet App",
    tagline: "Personal Expense Management System",
    summary:
      "A personal finance system built to answer a simple question clearly: where did my money go this month, and am I still inside my budget?",
    problem:
      "Most people know they spend, but not where. Scattered notes and messy sheets make it hard to see patterns, stick to limits, or trust the numbers once more than one person (or one busy month) is involved.",
    approach:
      "We started from the data model, not the UI. Users, categories, transactions, budgets, tags, reports, and audit logs were designed with real relationships and isolation rules, then wrapped in an authenticated ASP.NET Core app so every screen reflects one person’s finances accurately and privately.",
    built:
      "A full web app with signup that seeds default categories, a dashboard of income/expense/balance, category and transaction management, monthly budgets, searchable history, chart-backed reports, PDF/CSV export, and an audit trail of important changes.",
    learning:
      "This is where database theory became practical for me: good schema design is what makes dashboards trustworthy. If the relationships are right, the product feels calm; if they’re wrong, every chart lies.",
    tech: [
      "ASP.NET Core 8 MVC",
      "C#",
      "SQL Server",
      "Entity Framework Core",
      "Bootstrap 5",
      "Syncfusion EJ2",
      "JavaScript",
    ],
    collaborators: [
      "Alizah Nasir",
      "Nigam Siddiqui",
      "Mahnoor Abbasi",
      "Sanjna",
    ],
    category: "Academic · DBMS",
    accent: "#60A5FA",
    cover: "/projects/wallet/cover.jpg",
    images: [
      "/projects/wallet/cover.jpg",
      "/projects/wallet/ss-1.jpg",
      "/projects/wallet/ss-2.jpg",
      "/projects/wallet/ss-3.jpg",
      "/projects/wallet/ss-4.jpg",
    ],
    links: { demo: "", github: "" },
  },
  {
    id: "volunteer-connect",
    number: "03",
    title: "Volunteer Connect Pakistan",
    tagline: "Serve your community. Shape the nation.",
    summary:
      "A civic platform for the gap between wanting to help and knowing where to show up. It connects people with verified opportunities across Pakistan.",
    problem:
      "Pakistan has no shortage of goodwill. What it often lacks is a trusted place to find it. Volunteer roles hide in group chats and scattered posts, NGOs struggle to recruit reliably, and urgent needs like blood requests lose precious time when the right people never hear about them.",
    approach:
      "We designed the product around trust and fit: verified organizations, cause-based discovery, and matching by interest, location, and skills. Alongside that, we shaped flows for blood requests, emergency response, certificates, and separate experiences for volunteers, NGOs, hospitals, and universities.",
    built:
      "A live web platform with opportunity browsing and filters, civic storytelling on the home page, NGO-facing pathways, blood donation and emergency hubs, and volunteer-facing impact cues like hours, match scores, and certificates.",
    learning:
      "Building for community taught me that UX is ethical work too. Clarity, verification, and mobile-first design aren’t just polish. They’re what turn good intentions into real participation.",
    tech: ["Web", "Responsive UI", "Product design"],
    collaborators: [
      "Alizah Nasir",
      "Nigam Siddiqui",
      "Abdul Wasay",
      "Mahnur Abbasi",
    ],
    category: "Civic web platform",
    accent: "#34D399",
    cover: "/projects/volunteer-connect/cover.png",
    images: [
      "/projects/volunteer-connect/cover.png",
      "/projects/volunteer-connect/ss-1.png",
    ],
    links: {
      demo: "https://connect-pakistan-care.lovable.app/",
      github: "",
    },
  },
  {
    id: "sakura",
    number: "04",
    title: "Sakura Pathways",
    tagline: "Experience Tokyo Unfiltered",
    summary:
      "A Tokyo travel experience designed to feel like planning a trip with intention, not scrolling another generic destination dump.",
    problem:
      "Travel sites often overwhelm people with lists and leave them with no clear path. For someone dreaming about Tokyo, that means landmarks, food, culture, and packages stay disconnected, so planning feels noisy instead of exciting.",
    approach:
      "As a Software Engineering project, we built around a traveler’s journey: discover places and experiences, choose a package (or design a custom one), then connect with confidence through secure accounts. Requirements, design, implementation, and testing stayed tied to that path instead of random pages.",
    built:
      "A deployed travel site with destination storytelling, landmarks and food sections, four package tiers including a custom option, authentication via Supabase, and connect/feedback flows for real traveler questions.",
    learning:
      "I learned that software engineering isn’t paperwork for its own sake. When the process stays close to the user’s journey, the final product feels calmer, clearer, and more complete.",
    tech: ["HTML", "CSS", "JavaScript", "Supabase", "Vercel"],
    collaborators: [
      "Alizah Nasir",
      "Nigam Siddiqui",
      "Mahnur Abbasi",
    ],
    category: "Academic · Software Engineering",
    accent: "#F472B6",
    cover: "/projects/sakura/cover.png",
    images: [
      "/projects/sakura/cover.png",
      "/projects/sakura/ss-1.png",
      "/projects/sakura/ss-2.png",
      "/projects/sakura/ss-3.png",
      "/projects/sakura/ss-4.png",
      "/projects/sakura/ss-5.png",
    ],
    links: {
      demo: "https://sakurapathways.vercel.app",
      github: "",
    },
  },
] as const;

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces, motion, and product-facing web experiences.",
    items: [
      {
        name: "HTML / CSS",
        detail: "Layout, responsive design, and polished visual structure.",
        level: "can-use" as const,
      },
      {
        name: "JavaScript",
        detail: "Interactive UI behavior and client-side logic.",
        level: "can-use" as const,
      },
      {
        name: "Next.js / React",
        detail: "Component-driven sites and product landing experiences.",
        level: "can-use" as const,
      },
      {
        name: "Tailwind CSS",
        detail: "Fast, consistent styling systems for modern UIs.",
        level: "can-use" as const,
      },
      {
        name: "Three.js / motion",
        detail: "Exploring richer interaction and 3D presentation on the web.",
        level: "exploring" as const,
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, data, and the systems that make products work.",
    items: [
      {
        name: "ASP.NET Core",
        detail: "MVC apps, authentication, and structured server-side workflows.",
        level: "can-use" as const,
      },
      {
        name: "SQL Server / EF Core",
        detail: "Relational data modeling, CRUD, and reporting in course projects.",
        level: "can-use" as const,
      },
      {
        name: "Supabase",
        detail: "Hosted backend services for collaborative web projects.",
        level: "can-use" as const,
      },
      {
        name: "API thinking",
        detail: "Connecting frontend experiences to real data and services.",
        level: "studying" as const,
      },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    description: "Languages and foundations from coursework and practice.",
    items: [
      {
        name: "Python",
        detail: "Scripts, problem-solving, and early AI/ML experiments.",
        level: "can-use" as const,
      },
      {
        name: "C++",
        detail: "Core programming and OOP through university courses.",
        level: "can-use" as const,
      },
      {
        name: "C",
        detail: "Lower-level programming foundations.",
        level: "studying" as const,
      },
      {
        name: "Data Structures & Algorithms",
        detail: "Strengthening problem-solving and CS fundamentals.",
        level: "studying" as const,
      },
      {
        name: "Computer Networks",
        detail: "Hands-on topologies, VLANs, and Packet Tracer labs.",
        level: "can-use" as const,
      },
    ],
  },
  {
    id: "design",
    title: "Design",
    description: "Visual systems for products, events, and campaigns.",
    items: [
      {
        name: "UI / Visual Design",
        detail: "Clear interfaces and layouts for web and product stories.",
        level: "can-use" as const,
      },
      {
        name: "Graphic Design",
        detail: "Posters, social graphics, and event identities.",
        level: "can-use" as const,
      },
      {
        name: "Branding",
        detail: "Cohesive visual language across campaigns and teams.",
        level: "can-use" as const,
      },
      {
        name: "Figma",
        detail: "Actively building stronger interface design habits.",
        level: "studying" as const,
      },
      {
        name: "Canva",
        detail: "Fast production for social and event collateral.",
        level: "can-use" as const,
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "What I use to build, host, and collaborate.",
    items: [
      {
        name: "Git / GitHub",
        detail: "Version control and collaboration on projects.",
        level: "can-use" as const,
      },
      {
        name: "Vercel",
        detail: "Deploying and sharing web projects quickly.",
        level: "can-use" as const,
      },
      {
        name: "Linux",
        detail: "Comfortable enough for coursework and practice.",
        level: "studying" as const,
      },
      {
        name: "Cisco Packet Tracer",
        detail: "Network design and café hotspot lab work.",
        level: "can-use" as const,
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    description: "A new track I’m building from solid basics into deeper exploration.",
    items: [
      {
        name: "Machine Learning basics",
        detail: "Models, data, and evaluation. Foundations I can already work with.",
        level: "can-use" as const,
      },
      {
        name: "Python for ML",
        detail: "Using Python as the entry point into ML experiments and practice.",
        level: "can-use" as const,
      },
      {
        name: "AI-assisted building",
        detail: "Using AI tools to move faster while still learning the why.",
        level: "exploring" as const,
      },
      {
        name: "Product + AI ideas",
        detail: "Thinking about where AI can support real student projects.",
        level: "exploring" as const,
      },
    ],
  },
  {
    id: "lead",
    title: "Leadership",
    description: "Events, teams, and community work that sits beside the code.",
    items: [
      {
        name: "Event Management",
        detail: "Planning and running campus technology events end to end.",
        level: "can-use" as const,
      },
      {
        name: "Team Coordination",
        detail: "Delegating work and keeping people aligned.",
        level: "can-use" as const,
      },
      {
        name: "Community Building",
        detail: "GDGoC, TEDx, and campus collaborations.",
        level: "can-use" as const,
      },
      {
        name: "Campaign Ops",
        detail: "Promotion, logistics, and delivery for real audiences.",
        level: "can-use" as const,
      },
    ],
  },
] as const;

export const experiences = [
  {
    role: "Lead Organizer",
    org: "GDG on Campus MAJU",
    period: "October 2026 – Present",
    stage: "Leadership",
    summary:
      "Leading the campus developer community and organizing student-focused technology initiatives across technical, career, and community tracks.",
    points: [
      "Coordinate teams and delegate responsibilities across functional areas.",
      "Plan and execute technical, career, community, and networking events.",
      "Manage logistics, communication, branding, promotion, and execution.",
      "Develop event concepts, proposals, sponsorship ideas, and campaigns.",
    ],
  },
  {
    role: "Women in Tech, Co-Lead",
    org: "GDG on Campus MAJU",
    period: "October 2025 – October 2026",
    stage: "Leadership",
    summary:
      "Coordinated initiatives supporting women in technology alongside the wider GDGoC leadership team.",
    points: [
      "Helped plan and execute community activities.",
      "Managed tasks, timelines, and team coordination.",
      "Supported engagement and event execution.",
    ],
  },
  {
    role: "Graphics Lead",
    org: "GDG on Campus MAJU",
    period: "October 2024 – October 2026",
    stage: "Design",
    summary:
      "Led visual content for campus technology events: posters, campaigns, speaker graphics, and cohesive event identities.",
    points: [
      "Designed promotional posters, social graphics, carousels, and campaigns.",
      "Developed consistent visual identities for events.",
      "Collaborated with organizers to translate concepts into visual systems.",
    ],
  },
  {
    role: "Event Management & Graphics Team Member",
    org: "TEDxMAJU",
    period: "November 2025 – April 2026",
    stage: "Events",
    summary:
      "Supported TEDxMAJU through promotional design, logistics, and event-day operations.",
    points: [
      "Designed social posters and promotional content.",
      "Assisted with audience management and logistics.",
      "Supported overall event experience execution.",
    ],
  },
  {
    role: "Head of Operations",
    org: "Scientorious 2.0",
    period: "Leadership / Volunteering",
    stage: "Operations",
    summary:
      "Led operations with a focus on team coordination, logistics, and smooth event execution.",
    points: [
      "Managed operational responsibilities across the event workflow.",
      "Coordinated teams for reliable on-ground execution.",
    ],
  },
] as const;

export const certificates = [
  {
    id: "linux-essentials",
    title: "Linux Essentials",
    issuer: "Cisco Networking Academy",
    date: "Dec 2026",
    detail: "Completed Linux Essentials through the Cisco Networking Academy program.",
    src: "",
    href: "/certificates/linux-essentials.pdf",
  },
  {
    id: "icpc-regionalist-2026",
    title: "ICPC Regionalist 2026",
    issuer: "ICPC Foundation · Asia Topi",
    date: "Oct 2026",
    detail:
      "Ranked in The 2026 ICPC Asia Topi Online Preliminary Programming Contest representing MAJU.",
    src: "/assets/aistudio/image_a2c3a385.png",
    href: "/assets/aistudio/image_a2c3a385.png",
  },
  {
    id: "saylor-cs403",
    title: "Introduction to Modern Database Systems (CS403)",
    issuer: "Saylor Academy",
    date: "June 2026",
    detail: "Completed CS403: Introduction to Modern Database Systems with Saylor Academy.",
    src: "",
    href: "/certificates/dbms-cs403.pdf",
  },
  {
    id: "networking-essentials",
    title: "Networking Essentials",
    issuer: "Cisco Networking Academy · NANOTECHX",
    date: "Dec 2025",
    detail: "Completed Networking Essentials through the Cisco Networking Academy program.",
    src: "",
    href: "/certificates/network-technician.pdf",
  },
] as const;

export const designGroups = [
  {
    id: "figma-bootcamp",
    event: "Figma Bootcamp",
    org: "GDGoC MAJU",
    note: "Posters and social graphics for the workshop.",
    items: [
      {
        id: "figma-bootcamp-hassan",
        title: "Figma Bootcamp",
        src: "/design/figma-bootcamp-hassan.jpg",
      },
      {
        id: "figma-confused",
        title: "Confused by Figma?",
        src: "/design/figma-confused.jpg",
      },
      {
        id: "figma-meme-grid",
        title: "Figma Meme Grid",
        src: "/design/figma-meme-grid.jpg",
      },
      {
        id: "figma-bootcamp-naruto",
        title: "Figma Bootcamp Campaign",
        src: "/design/figma-bootcamp-naruto.jpg",
      },
    ],
  },
  {
    id: "ai-sessions",
    event: "AI & Prompt Sessions",
    org: "GDGoC MAJU",
    note: "Event and speaker graphics for campus tech sessions.",
    items: [
      {
        id: "gdg-smart-tools",
        title: "Smart Tools, Smarter Minds",
        src: "/design/gdg-smart-tools.jpg",
      },
      {
        id: "gdg-speaker-uzair",
        title: "Meet the Speaker: Prompt to Product",
        src: "/design/gdg-speaker-uzair.png",
      },
      {
        id: "gdg-speaker-raheel",
        title: "Meet the Speaker: Beyond the Prompt",
        src: "/design/gdg-speaker-raheel.jpg",
      },
    ],
  },
  {
    id: "gdg-branding",
    event: "GDGoC Team Branding",
    org: "GDGoC MAJU",
    note: "Small branding pieces for the campus chapter.",
    items: [
      {
        id: "gdg-design-lead",
        title: "Design Lead card",
        src: "/design/gdg-design-lead-card.jpg",
      },
      {
        id: "gdg-core-team",
        title: "Core Team ID Series",
        src: "/design/gdg-core-team-ids.jpg",
      },
    ],
  },
  {
    id: "tedx",
    event: "TEDxMAJU",
    org: "TEDxMAJU",
    note: "Recruitment and promo graphics from the team.",
    items: [
      {
        id: "tedx-join",
        title: "Join the Team",
        src: "/design/tedx-join-team.png",
      },
      {
        id: "tedx-team",
        title: "Team Member card",
        src: "/design/tedx-team-alizah.jpg",
      },
      {
        id: "tedx-business",
        title: "Small Businesses Onboard",
        src: "/design/tedx-small-business.png",
      },
    ],
  },
] as const;

export const avatarLabels = ["CODE", "DESIGN", "BUILD", "LEAD"] as const;
