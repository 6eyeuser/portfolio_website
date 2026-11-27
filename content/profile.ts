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
    "Final-year B.Tech CSE student building evaluated, production-minded AI systems.",
  intro:
    "I work on systems that have to prove themselves: a text-to-SQL agent measured on BIRD Dev, a cost-quality LLM router measured against a judge, and an autonomous terminal agent measured on a fixed task suite. Each one ships with the harness that produced its numbers.",
  availability: "Available from August 2027",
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
    items: ["Python", "TypeScript", "C++", "JavaScript", "C", "Java", "SQL", "HTML5", "CSS3"],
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
    ],
  },
  {
    id: "backend",
    label: "Backend & Distributed Systems",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "GraphQL",
      "Redis / RQ",
      "GitHub Apps & Webhooks",
      "HMAC-SHA256 / PyJWT",
      "Zod",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Full-Stack",
    items: ["Next.js 14", "React", "Tailwind CSS", "Zustand", "Streamlit"],
  },
  {
    id: "databases",
    label: "Databases & Caching",
    items: ["PostgreSQL", "Prisma ORM", "SQLite", "MongoDB", "Supabase", "Redis"],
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
    ],
  },
  {
    id: "web3",
    label: "Web3 & Blockchain",
    items: ["Wagmi", "RainbowKit", "Viem", "Etherscan API", "Ethereum (Sepolia)"],
  },
];
