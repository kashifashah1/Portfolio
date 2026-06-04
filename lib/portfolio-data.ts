import {
  Braces,
  Code2,
  Database,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Target,
  Terminal,
  Trophy
} from "lucide-react";

export const profile = {
  name: "Kashifa Shah",
  role: "Backend Developer | Node.js Developer",
  location: "Indore, Madhya Pradesh",
  email: "kashifa.shah24@gmail.com",
  linkedin: "https://linkedin.com/in/kashifa-shah-4974aa272",
  github: "https://github.com/kashifashah1",
  leetcode: "https://leetcode.com/u/kashifa_shah",
  resumePdf:
    "https://docs.google.com/document/d/1Tv4EBZ3Q4uLbFFfe99ir963asX8rSSppp57wOfUWpSI/export?format=pdf",
  intro:
    "Passionate Backend Developer skilled in Node.js, Express.js, MongoDB, PostgreSQL, and REST API development. Built scalable projects with secure authentication, backend APIs, and database integration."
};

export const recruiterFacts = [
  { value: "8.71", label: "CGPA" },
  { value: "115+", label: "LeetCode solved" },
  { value: "3", label: "Product projects" },
  { value: "GSSoC", label: "Open source" }
];

export const hireHighlights = [
  {
    title: "Backend-first thinking",
    copy: "Comfortable designing REST APIs, auth flows, database schemas, and CRUD-heavy services."
  },
  {
    title: "Project ownership",
    copy: "Turns requirements into product-like workflows with API features, dashboards, and responsive UX."
  },
  {
    title: "Interview-ready fundamentals",
    copy: "Maintains DSA practice while strengthening OOPs, DBMS, SQL, and system workflow clarity."
  },
  {
    title: "Internship exposure",
    copy: "Worked with AI, cloud, analytics datasets, deployment concepts, and measurable model outcomes."
  }
];

export const journey = [
  {
    period: "2023",
    title: "Started CSE at Medicaps University",
    copy: "Built programming foundations through Java, C, C++, Python, SQL, OOPs, DBMS, and DSA."
  },
  {
    period: "2024",
    title: "Moved toward backend development",
    copy: "Focused on Node.js, Express.js, authentication, CRUD operations, API integration, and database-backed applications."
  },
  {
    period: "2025",
    title: "Built product-style full-stack projects",
    copy: "Shipped MERN and PERN projects with PostgreSQL, secure auth, REST APIs, AI features, and user workflows."
  },
  {
    period: "Now",
    title: "Preparing for backend and software internships",
    copy: "Combining internships, DSA progress, open source, and project case studies for placement-ready applications."
  }
];

export const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Java", "C", "C++", "Python", "JavaScript", "SQL"]
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Authorization", "CRUD Operations", "API Integration"]
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MongoDB", "PostgreSQL", "MySQL"]
  },
  {
    title: "Frontend",
    icon: Layers3,
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    title: "Tools",
    icon: Terminal,
    items: ["Git", "GitHub", "Postman"]
  },
  {
    title: "Core Concepts",
    icon: Braces,
    items: ["DSA", "OOPs", "DBMS"]
  }
];

export const backendSystems = [
  {
    title: "Auth Systems",
    icon: ShieldCheck,
    copy: "JWT login, protected routes, role-aware authorization, and secure session-thinking for APIs."
  },
  {
    title: "REST API Backends",
    icon: Network,
    copy: "Express.js endpoints for resources, validation-friendly CRUD, API integration, and Postman testing."
  },
  {
    title: "Database Workflows",
    icon: Database,
    copy: "Schema planning, relations, PostgreSQL CRUD operations, MongoDB documents, and efficient data access."
  },
  {
    title: "AI-Integrated Products",
    icon: Target,
    copy: "Backend workflows that connect user inputs, AI responses, persistence, and responsive product screens."
  }
];

export const experiences = [
  {
    role: "AI & Cloud Intern",
    company: "Edunet Foundation AICTE",
    period: "Jun 2025 - Oct 2025",
    points: [
      "Built an AI-based Garbage Classification system using EfficientNetV2B2 with 91% accuracy.",
      "Developed an AI Travel Assistant using IBM Granite model and cloud deployment technologies."
    ]
  },
  {
    role: "Data Analytics Intern",
    company: "Vodafone Idea Foundation AICTE",
    period: "AICTE Internship",
    points: [
      "Analyzed 8K+ Netflix dataset records to identify content and regional viewing trends.",
      "Processed 20K+ Airbnb listings for pricing analysis and customer behavior insights."
    ]
  }
];

export const projects = [
  {
    title: "AI Recipe Generator",
    stack: "MERN + AI Integration",
    period: "Jun 2025 - Aug 2025",
    tags: ["MERN", "AI", "PostgreSQL", "Backend"],
    github: "https://github.com/kashifashah1",
    demo: "https://github.com/kashifashah1",
    description:
      "Developed an AI-powered recipe generation platform using React.js, Node.js, Express.js, and PostgreSQL.",
    features: [
      "AI recipe generation based on ingredients and user preferences",
      "Secure authentication",
      "Saved recipe history",
      "Responsive recipe workspace"
    ],
    techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT", "REST APIs", "AI Integration"],
    problem:
      "Users often have ingredients but no clear recipe path that matches preferences, time, and available pantry items.",
    solution:
      "Created a guided recipe generation workflow where the backend accepts ingredients, authenticates users, requests AI output, and stores recipe history.",
    architecture: ["React UI", "Express API", "JWT Auth", "AI Service", "PostgreSQL"],
    backendHighlights: [
      "Designed REST endpoints for recipe generation, saved recipes, auth, and user preferences",
      "Integrated PostgreSQL persistence for recipe history and user-owned records",
      "Protected generation and saved-recipe routes with JWT authentication"
    ],
    databaseDesign: [
      "PostgreSQL database integration",
      "User records, saved recipes, preferences, and generated recipe history",
      "CRUD operations for storing and retrieving generated recipes"
    ],
    challenges: [
      "Structured AI responses into usable recipe data",
      "Balanced user preference inputs with reliable backend persistence"
    ],
    interviewQuestions: [
      "How would you secure AI generation endpoints?",
      "How would you model saved recipes in PostgreSQL?",
      "How would you handle invalid AI output?",
      "How would you rate limit recipe generation?"
    ]
  },
  {
    title: "Women Empowerment & Self-Defense Platform",
    stack: "MERN Stack",
    period: "Jun 2025 - Aug 2025",
    tags: ["MERN", "Backend", "Auth"],
    github: "https://github.com/kashifashah1",
    demo: "https://github.com/kashifashah1",
    description:
      "Built a full-stack women empowerment platform with self-defense learning modules, quizzes, and mini-games.",
    features: [
      "Self-defense learning modules",
      "Quizzes and gamified practice",
      "Secure authentication",
      "Interactive responsive UI"
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs", "MERN"],
    problem:
      "Self-defense education can feel fragmented, passive, and hard to practice consistently through a single digital product.",
    solution:
      "Built a learning platform with modules, quizzes, gamified practice, secure access, and scalable APIs for content and progress.",
    architecture: ["React UI", "Express API", "JWT Auth", "MongoDB", "Progress Data"],
    backendHighlights: [
      "Built scalable REST APIs for modules, quizzes, users, and progress tracking",
      "Used JWT authentication for secure user-specific learning history",
      "Structured content and quiz data for future module expansion"
    ],
    databaseDesign: [
      "Users, learning modules, quiz attempts, and progress tracking",
      "Document-based content storage for flexible module expansion",
      "Backend routes for quiz scoring and progress updates"
    ],
    challenges: [
      "Made educational flows interactive instead of static",
      "Designed APIs that can support more modules and practice modes"
    ],
    interviewQuestions: [
      "How would you protect user progress routes?",
      "How would you scale content modules?",
      "How would you design quiz attempt storage?",
      "How would you prevent duplicate progress updates?"
    ]
  },
  {
    title: "Grocery Delivery App",
    stack: "PERN Stack",
    period: "Jun 2025 - Aug 2025",
    tags: ["PERN", "PostgreSQL", "Backend"],
    github: "https://github.com/kashifashah1",
    demo: "https://github.com/kashifashah1",
    description:
      "Developed a grocery delivery application with product management, cart system, and order tracking.",
    features: [
      "Product management",
      "Cart system",
      "Order tracking",
      "Authentication",
      "Efficient data management"
    ],
    techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT", "REST APIs", "PERN"],
    problem:
      "Grocery ordering requires reliable product data, cart accuracy, checkout state, and order tracking across multiple user actions.",
    solution:
      "Implemented product, cart, and order workflows with Express REST APIs, PostgreSQL CRUD operations, authentication, and efficient data management.",
    architecture: ["React UI", "Express API", "JWT Auth", "PostgreSQL", "Orders"],
    backendHighlights: [
      "Created Express.js REST APIs for products, carts, orders, and protected user actions",
      "Implemented PostgreSQL CRUD operations for product and order workflows",
      "Designed relational order data for clean cart-to-checkout transitions"
    ],
    databaseDesign: [
      "PostgreSQL CRUD operations",
      "Product, cart item, user, and order tables",
      "Relational structure for order items and inventory-friendly queries"
    ],
    challenges: [
      "Maintained cart state across user actions",
      "Mapped relational order data cleanly for API responses"
    ],
    interviewQuestions: [
      "How would you model cart and order tables?",
      "How would you prevent stale product prices?",
      "How would you design order status transitions?",
      "How would you test product CRUD APIs?"
    ]
  }
];

export const education = {
  degree: "Bachelor of Technology in Computer Science Engineering",
  school: "Medicaps University, Indore",
  period: "2023 - 2027",
  cgpa: "8.71"
};

export const codingStats = [
  { value: "115+", label: "LeetCode problems solved" },
  { value: "DSA", label: "Strong problem solving" },
  { value: "GSSoC", label: "Open-source contributor" }
];

export const certificates = [
  "Artificial Intelligence - IBM SkillsBuild",
  "Cloud Computing - IBM SkillsBuild",
  "Azure Fundamentals - Microsoft Elevate",
  "Data Visualization - IBM SkillsBuild"
];

export const contactLinks = [
  { label: "Email", href: "mailto:kashifa.shah24@gmail.com", icon: Mail },
  { label: "LinkedIn", href: "https://linkedin.com/in/kashifa-shah-4974aa272", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/kashifashah1", icon: Github },
  { label: "LeetCode", href: "https://leetcode.com/u/kashifa_shah", icon: Trophy }
];
