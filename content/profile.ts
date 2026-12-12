/**
 * Typed profile data. Facts come from the current resume, the internship
 * certificate and the project READMEs. Nothing here is invented.
 */

export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  summary: string;
  kind: "work" | "education";
  ongoing?: boolean;
  href?: string;
  hrefLabel?: string;
};

export const profile = {
  name: "Kartik Kumar",
  shortName: "Kartik",
  role: "Software Engineer · AI Engineer",
  headline:
    "Final-year B.Tech CSE student building AI and software systems that are measured, not assumed.",
  intro:
    "I take problems where the answer has to be checkable, then build the harness that checks it. That has meant a text-to-SQL agent evaluated on BIRD Dev, a cost-quality LLM router scored against a judge, an autonomous terminal agent held to a fixed task suite, and a computer-vision internship at IIT Bhubaneswar building classroom behaviour detection. Each one ships with the numbers, the failure cases included.",
  ambition:
    "I want to spend the next decade on software that is genuinely creative: systems nobody has quite built before, where machine learning does the part that rules cannot. Not chat wrappers — research ideas carried all the way to something a person can run. I care about both sides of that line, the model and the engineering around it, and I would rather ship one honest system than a dozen demos.",
  availability: "Open to software & ML roles and projects",
  location: "Jhansi, Uttar Pradesh, India",
  photo: "/photo.webp",
  github: "https://github.com/6eyeuser",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100",
} as const;

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};

export const contact = {
  email: "kartik260444@gmail.com",
  phone: "+91 9263713279",
  phoneHref: "+919263713279",
  socials: [
    { label: "GitHub", handle: "6eyeuser", href: "https://github.com/6eyeuser" },
    {
      label: "LinkedIn",
      handle: "kartikyadavbiet",
      href: "https://www.linkedin.com/in/kartikyadavbiet/",
    },
    { label: "X", handle: "@Kartiko_orz", href: "https://x.com/Kartiko_orz" },
    {
      label: "Instagram",
      handle: "oyekartikrukja",
      href: "https://www.instagram.com/oyekartikrukja/",
    },
    {
      label: "Discord",
      handle: "1131341248901419189",
      href: "https://discordapp.com/users/1131341248901419189",
    },
    { label: "LeetCode", handle: "kartik26044", href: "https://leetcode.com/u/kartik26044/" },
    {
      label: "Codeforces",
      handle: "Kartikn_Yadav",
      href: "https://codeforces.com/profile/Kartikn_Yadav",
    },
    {
      label: "CodeChef",
      handle: "angel_whisk_95",
      href: "https://www.codechef.com/users/angel_whisk_95",
    },
  ] satisfies SocialLink[],
};

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Bundelkhand Institute of Engineering and Technology (BIET), Jhansi",
  period: "Jun 2023 – 2027 (expected)",
  detail: "CGPA 7.5/10",
};

export const experience: TimelineEntry[] = [
  {
    org: "IIT Bhubaneswar",
    role: "AI/ML Research Intern",
    period: "May – Jul 2026",
    kind: "work",
    summary:
      "Built a human behaviour and engagement detection system for classroom CCTV footage: YOLOv8 and YOLO11 pipelines tracking hand and head movement, plus a vector-based method for student gaze direction. Also prepared the detection dataset used for training.",
    href: "/certificate",
    hrefLabel: "View certificate",
  },
];

export const certificate = {
  org: "Indian Institute of Technology Bhubaneswar",
  department: "Department of Computer Science & Engineering",
  title: "Internship Certificate",
  awardee: "Kartik Kumar",
  roll: "2300430100033",
  programme: "B.Tech (Computer Science & Engineering), BIET Jhansi",
  period: "27 May 2026 – 10 July 2026",
  mode: "Offline internship",
  project:
    "Student Activity Analysis, Vehicle Classification, Object Detection, Object Tracking",
  supervisor: "Debi Prosad Dogra, PhD",
  supervisorRole: "Associate Professor, Department of Computer Science & Engineering",
  issued: "09 August 2026",
  note: "Successfully completed the internship under supervision. Performance found to be highly satisfactory.",
};

export const skills: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      "Python",
      "TypeScript",
      "C++",
      "JavaScript",
      "C",
      "Java",
      "C#",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "agentic-ai",
    label: "Applied AI & Agentic Systems",
    items: [
      "Tree-sitter (AST)",
      "Ollama",
      "Gemini API",
      "Groq API",
      "Anthropic / OpenAI APIs",
      "ONNX Runtime (int8)",
      "Unsloth (QLoRA)",
      "Hugging Face Transformers",
      "Hybrid BM25 + Dense Retrieval",
      "LLM Routing & Cascades",
      "Tool-Calling Agents",
      "Sentence Transformers",
      "MiniLM Embeddings",
      "Reciprocal Rank Fusion (RRF)",
    ],
  },
  {
    id: "eval-reliability",
    label: "AI Eval & Reliability",
    items: [
      "Paired Bootstrap CIs",
      "McNemar's Test",
      "Cohen's Kappa Auditing",
      "ECE & Sigmoid Calibration",
      "Ablation Harnesses",
      "LLM-as-a-Judge & Verifiers",
      "Grounding Validators",
    ],
  },
  {
    id: "ml-cv-voice",
    label: "ML, Computer Vision & Voice",
    items: [
      "PyTorch",
      "Scikit-learn",
      "YOLOv8 / YOLO11",
      "OpenCV",
      "BERT / NLP",
      "Faster-Whisper",
      "Deepgram Nova-2",
      "Offline STT-LLM-TTS",
      "TensorRT",
      "Ultralytics",
      "SCRFD",
      "Extended Kalman Filter",
      "MobileNet",
    ],
  },
  {
    id: "backend",
    label: "Backend & Distributed Systems",
    items: [
      "FastAPI",
      "Django REST Framework",
      "Spring Boot",
      "Spring JDBC",
      "ASP.NET Core",
      ".NET",
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "WebSockets",
      "GraphQL",
      "Redis / RQ",
      "GitHub Apps & Webhooks",
      "HMAC-SHA256 / PyJWT",
      "Zod",
      "Serper API",
      "Gmail API",
      "ROS2",
      "Telegram Bot API",
      "Dapper",
      "Embedded Postgres",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Full-Stack",
    items: [
      "Next.js 14",
      "React",
      "Vue 3",
      "Tailwind CSS",
      "Zustand",
      "Streamlit",
      "Vite",
      "TanStack Query",
      "dnd-kit",
      "Pinia",
      "ECharts",
      "Vue Router",
    ],
  },
  {
    id: "databases",
    label: "Databases & Caching",
    items: [
      "PostgreSQL",
      "SQL Server",
      "Prisma ORM",
      "SQLite",
      "MongoDB",
      "Supabase",
      "Redis",
      "PGlite",
    ],
  },
  {
    id: "systems-devops",
    label: "Systems, Security & Testing",
    items: [
      "Docker",
      "Linux Sandboxing",
      "node-pty (PTY)",
      "Symlink Path Jails",
      "Pytest",
      "Vitest",
      "httpx / TestClient",
      "Git & GitHub",
      "xUnit",
      "Playwright",
      "ruff",
    ],
  },
  {
    id: "web3",
    label: "Web3 & Blockchain",
    items: [
      "Wagmi",
      "RainbowKit",
      "Viem",
      "Etherscan API",
      "Ethereum (Sepolia)",
      "Solana",
      "Solana Wallet Adapter",
      "Solana Web3.js",
    ],
  },
];
