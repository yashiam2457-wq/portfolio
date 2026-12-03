import { TechnicalExperience } from '../types/portfolio';

export const personalProfile = {
  name: "Yash Gupta",
  handle: "yashiam2457-wq",
  callsign: "SYSTEMS_SECURITY_ARCHITECT",
  title: "AI/ML Engineer & Systems Software Architect",
  specialization: "Operating System Kernels • GraphRAG & Offline Inference • Zero-Knowledge Cryptography • Computer Vision",
  location: "Kanpur, India",
  email: "yashgupta.9413work@gmail.com",
  phone: "+91 6394009063",
  status: "ACTIVE_ENGINEERING",
  terminalPrompt: "yash@kernel-node:~$",
  summary: `Computer Science & Engineering undergraduate (AI & ML) with hands-on systems, cloud platforms, and security engineering experience. Architected and deployed NerdLume (nerdlume.com) on Cloudflare Edge with multi-agent LLM orchestration and D1 relational storage. Co-Founder, Software Engineer at Pradite (pradite.com), a verification engine for AI-generated code that reports a defect only when a deterministic test failure or execution trace confirms it. Architected custom bootable x86 multitasking OS kernels, local-first zero-cloud GraphRAG platforms, sub-50ms ASL computer vision pipelines, and geospatial remote sensing pipelines.`,
  domains: [
    {
      name: "Operating Systems & Kernel Engineering",
      id: "kernel-os",
      icon: "Cpu",
      description: "16-bit real-mode bare-metal multitasking kernel, MBR bootloader, IVT handlers (INT 10h, 13h, 16h), PIT preemptive scheduler (INT 08h), and native FAT12/16 filesystem."
    },
    {
      name: "Offline GraphRAG & Local LLM Systems",
      id: "local-llm",
      icon: "Network",
      description: "Zero-cloud GraphRAG pairing FAISS vector search with Neo4j 2-hop graph expansion, RapidOCR/Tesseract pipelines, Cytoscape.js visualization, and offline 4-bit Gemma LLM inference."
    },
    {
      name: "Systems Security & Zero-Knowledge Auth",
      id: "systems-security",
      icon: "Shield",
      description: "Client-side Key Derivation Function (KDF) using Argon2id via libsodium WebAssembly, encrypted client memory via IndexedDB, and zero-knowledge authentication."
    },
    {
      name: "Computer Vision & Kinematics",
      id: "computer-vision",
      icon: "Eye",
      description: "Real-time ASL recognition recognizing 26 alphabet signs with 92%+ accuracy at <50ms latency using MediaPipe 21-point landmarks and 68-D geometric feature vectors."
    }
  ],
  education: {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    institution: "Kanpur Institute of Technology (KIT), AKTU",
    period: "2023 – 2027",
    specialization: "Artificial Intelligence & Machine Learning",
    academicRecord: "SGPA: 7.81/10 (Semester 6) | Cumulative CGPA: 7.39/10",
    coursework: [
      "Operating Systems",
      "Data Structures & Algorithms",
      "Computer Networks",
      "Database Management Systems",
      "Computer Vision"
    ]
  },
  technicalExperience: [
    {
      company: "NerdLume",
      role: "Founder & Lead Cloud Architect",
      period: "2026 – Present",
      location: "Remote • nerdlume.com",
      highlights: [
        "Architected and deployed NerdLume (nerdlume.com), a production AI academic platform on Cloudflare Workers edge serving scholars with <45ms TTFB latency and automated GitHub Actions CI/CD.",
        "Engineered a promptless parameterized AI synthesis engine eliminating manual prompt formatting: converts raw topics into structured notes, step-by-step numerical derivations, runnable code, and practical/assignment files via multi-agent failover orchestration (Gemini, Groq, Mistral).",
        "Built edge persistence with Cloudflare D1 (SQLite) and KV caching, automated Razorpay HMAC-SHA256 payment webhooks, 3D Leitner flashcards, and a 45-minute timed examination simulator."
      ],
      technologies: ["Next.js 14", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Python", "LLM Orchestration", "Razorpay", "Tailwind CSS"]
    },
    {
      company: "Pradite",
      role: "Co-Founder, Software Engineer",
      period: "2026 to Present",
      location: "Kanpur, India",
      highlights: [
        "Co-founded Pradite, a verification engine for AI-generated code that reports a defect only when a deterministic test failure or execution trace confirms it. That cuts out the guesswork findings that make AI code review noisy.",
        "Built client-side encryption so users' code and verification traces never leave the browser unencrypted. Keys are derived with Argon2id (libsodium in WebAssembly, 64 MB memory, 3 passes), and the data syncs to the cloud as encrypted envelopes the server cannot read.",
        "Built a local-first workspace on the File System Access API and Monaco Editor. It opens and verifies a repository inside the browser without uploading any source code, and includes codebase indexing, diff inspection and cross-checking of results across several LLMs."
      ],
      technologies: ["TypeScript", "React 19", "libsodium (WebAssembly)", "Argon2id", "IndexedDB", "File System Access API", "Monaco Editor"]
    },
    {
      company: "India Space Academy",
      role: "Remote Sensing & Geospatial Software Engineering Intern",
      period: "May 2026 – July 2026",
      location: "Remote",
      highlights: [
        "Developed automated satellite imagery pipelines using Python, Google Earth Engine (GEE), and QGIS to compute Land Surface Temperature (LST) and Normalized Difference Built-Up Index (NDBI) distributions.",
        "Conducted atmospheric aerosol optical depth (AOD) and particulate distribution analysis over multi-temporal datasets; authored verified 19-page institutional research report (Project P-RS01)."
      ],
      technologies: ["Python", "Google Earth Engine (GEE)", "QGIS", "Satellite Data Processing", "Aerosol Analysis", "Remote Sensing"]
    }
  ] as TechnicalExperience[],
  achievements: [
    {
      title: "Aviothic 2.0 Winner (1st Place)",
      description: "Led a 4-member engineering team to deliver and present a functional AI prototype within a 24-hour hackathon sprint.",
      date: "2024"
    },
    {
      title: "Hackathons & Research Benchmarking",
      description: "Techkriti '25 (IIT Kanpur) & Hack with UP participant; authored benchmarking study proving ML-based CV pipelines beat rule-based methods by ~30% accuracy and 2x frame speed.",
      date: "2024 – 2025"
    },
    {
      title: "150+ DSA Problems Solved",
      description: "Demonstrated strong algorithmic foundations across LeetCode & HackerRank in dynamic programming, graph algorithms, and bit manipulation.",
      date: "Ongoing"
    }
  ],
  certifications: [
    {
      title: "Google IT Automation with Python",
      issuer: "Coursera",
      status: "Verified"
    },
    {
      title: "Practical Python for AI Coding",
      issuer: "KAIST",
      status: "Verified"
    },
    {
      title: "Python Data Structures",
      issuer: "University of Michigan",
      status: "Verified"
    }
  ],
  links: {
    github: "https://github.com/yashiam2457-wq",
    linkedin: "https://linkedin.com/in/yash-gupta-b9b632339",
    email: "mailto:yashgupta.9413work@gmail.com",
    gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=yashgupta.9413work@gmail.com",
    nerdlume: "https://nerdlume.com",
    pradite: "https://pradite.com",
    resume: `${import.meta.env.BASE_URL}Yash_Gupta_Resume.pdf`
  }
};
