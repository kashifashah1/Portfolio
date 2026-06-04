const resumeSections = [
  {
    title: "PROFILE",
    items: [
      "Backend Developer and Computer Science Engineering student at Medicaps University, Indore, focused on Node.js, Express.js, REST APIs, JWT authentication, MongoDB, PostgreSQL, and MySQL.",
      "Built full-stack MERN/PERN projects with secure authentication, database integration, API workflows, and responsive product interfaces."
    ]
  },
  {
    title: "EDUCATION",
    items: [
      "Bachelor of Technology in Computer Science Engineering - Medicaps University, Indore | 2023 - 2027 | CGPA: 8.71"
    ]
  },
  {
    title: "SKILLS",
    items: [
      "Languages: Java, C, C++, Python, JavaScript, SQL",
      "Backend: Node.js, Express.js, REST APIs, JWT Authentication, Authorization, CRUD Operations, API Integration",
      "Databases: MongoDB, PostgreSQL, MySQL",
      "Frontend: React.js, Next.js, HTML, CSS, Tailwind CSS",
      "Tools and Concepts: Git, GitHub, Postman, DSA, OOPs, DBMS"
    ]
  },
  {
    title: "EXPERIENCE",
    items: [
      "AI & Cloud Intern - Edunet Foundation AICTE | Jun 2025 - Oct 2025",
      "Built an AI-based Garbage Classification system using EfficientNetV2B2 with 91% accuracy.",
      "Developed an AI Travel Assistant using IBM Granite model and cloud deployment technologies.",
      "Data Analytics Intern - Vodafone Idea Foundation AICTE",
      "Analyzed 8K+ Netflix dataset records to identify content and regional viewing trends.",
      "Processed 20K+ Airbnb listings for pricing analysis and customer behavior insights."
    ]
  },
  {
    title: "PROJECTS",
    items: [
      "AI Recipe Generator - MERN + AI Integration | Jun 2025 - Aug 2025",
      "Developed an AI-powered recipe platform using React.js, Node.js, Express.js, and PostgreSQL with secure authentication, REST APIs, AI recipe generation, saved recipe history, and responsive UI.",
      "Women Empowerment & Self-Defense Platform - MERN Stack | Jun 2025 - Aug 2025",
      "Built a full-stack platform with self-defense learning modules, quizzes, gamified practice, JWT authentication, scalable REST APIs, and interactive responsive UI.",
      "Grocery Delivery App - PERN Stack | Jun 2025 - Aug 2025",
      "Developed product management, cart, and order tracking workflows using Express.js REST APIs, PostgreSQL CRUD operations, authentication, and efficient data management."
    ]
  },
  {
    title: "CERTIFICATIONS",
    items: [
      "Artificial Intelligence - IBM SkillsBuild",
      "Cloud Computing - IBM SkillsBuild",
      "Azure Fundamentals - Microsoft Elevate",
      "Data Visualization - IBM SkillsBuild"
    ]
  },
  {
    title: "ACHIEVEMENTS",
    items: [
      "Solved 115+ LeetCode problems with strong DSA and problem-solving practice.",
      "Open-source contributor at GirlScript Summer of Code.",
      "Built backend-focused projects suitable for Backend Developer, Node.js Developer, MERN Developer, and Software Engineer internship roles."
    ]
  }
];

function escapePdf(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text: string, max = 94) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function createPdf() {
  const pages: string[][] = [[]];
  let page = pages[0];
  let y = 760;

  const addLine = (text: string, size = 9.5, indent = 0) => {
    if (y < 52) {
      page = [];
      pages.push(page);
      y = 760;
    }
    const x = 46 + indent;
    page.push(`BT /F1 ${size} Tf ${x} ${y} Td (${escapePdf(text)}) Tj ET`);
    y -= size + 5.5;
  };

  addLine("KASHIFA SHAH", 20);
  addLine("Backend Developer | Node.js Developer | Indore, Madhya Pradesh", 10.5);
  addLine("kashifa.shah24@gmail.com | linkedin.com/in/kashifa-shah-4974aa272 | github.com/kashifashah1 | leetcode.com/u/kashifa_shah", 8.5);
  y -= 8;

  for (const section of resumeSections) {
    addLine(section.title, 11.5);
    for (const item of section.items) {
      const lines = wrapText(item);
      lines.forEach((line, index) => addLine(`${index === 0 ? "- " : "  "}${line}`, 9.2, 8));
    }
    y -= 6;
  }

  const objects: string[] = [];
  const pageObjectIds: number[] = [];
  const fontObjectId = 3;

  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "";
  objects[fontObjectId] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

  let nextId = 4;
  for (const content of pages) {
    const contentId = nextId++;
    const pageId = nextId++;
    const stream = content.join("\n");
    objects[contentId] = `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontObjectId} 0 R >> >> /Contents ${contentId} 0 R >>`;
    pageObjectIds.push(pageId);
  }

  objects[2] = `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageObjectIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = Buffer.byteLength(pdf);
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id += 1) {
    pdf += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "utf-8");
}

export function GET() {
  return new Response(createPdf(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Kashifa_Shah_Resume.pdf"'
    }
  });
}
