import { SkillItem } from '../types/portfolio';

export const skillsData: { category: string; description: string; skills: SkillItem[] }[] = [
  {
    category: "Languages",
    description: "Core programming and systems languages actively used in production and kernel development.",
    skills: [
      {
        name: "Python",
        category: "Languages",
        verifiedIn: ["NerdLume", "Enterprise GraphRAG", "Stock AI", "Hand Sign Translator", "India Space Academy"],
        depth: "Core / Production",
        highlights: "ThreadingHTTPServer, Multi-agent LLM orchestration, FastAPI, PyTorch, Scikit-Learn, NumPy, NetworkX, pytest."
      },
      {
        name: "C & C++",
        category: "Languages",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "Freestanding C, bare-metal pointers, hardware register access, memory structures, low-level OS utilities."
      },
      {
        name: "16-Bit x86 Assembly",
        category: "Languages",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "Real-mode x86 assembly, MBR boot sector (0x7C00), IVT interrupt service routines, CPU register state management."
      },
      {
        name: "SQL",
        category: "Languages",
        verifiedIn: ["NerdLume", "Stock AI", "Offline Roleplay AI", "Pradite"],
        depth: "Core / Production",
        highlights: "Cloudflare D1 (edge SQLite), relational schema design, multi-table persistence, indexing, and ACID transactions."
      },
      {
        name: "TypeScript, Next.js & React",
        category: "Languages",
        verifiedIn: ["NerdLume", "Pradite", "Enterprise GraphRAG UI", "Portfolio"],
        depth: "Core / Production",
        highlights: "Next.js 14 App Router, TypeScript strict typing, Tailwind CSS, Framer Motion, IndexedDB client caching, responsive HUD."
      }
    ]
  },
  {
    category: "Systems & Architecture",
    description: "Low-level bare-metal kernel architecture, bootloaders, timers, and filesystems.",
    skills: [
      {
        name: "MBR Bootloaders & BIOS Services",
        category: "Systems",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "512-byte MBR bootloader, hardware abstraction over BIOS interrupts (INT 10h video, INT 13h disk I/O, INT 16h keyboard)."
      },
      {
        name: "16-Bit Real-Mode Multitasking Kernel",
        category: "Systems",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "Modular kernel architecture, Task Control Blocks (TCBs), preemptive scheduling, and custom interrupt service routines."
      },
      {
        name: "PIT Timer Scheduling (INT 08h)",
        category: "Systems",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "8254 Programmable Interval Timer (PIT) calibrated for preemptive time slicing and hardware interrupt dispatch."
      },
      {
        name: "Interrupt Vector Table (IVT) Handlers",
        category: "Systems",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "Real-mode IVT manipulation at physical 0x0000:0x0000, hooking hardware ticks and BIOS system calls."
      },
      {
        name: "FAT12 / FAT16 Filesystem Drivers",
        category: "Systems",
        verifiedIn: ["VAI OS"],
        depth: "Core / Production",
        highlights: "Native FAT boot sector parsing, cluster chain allocation tables, directory entry traversal, and file I/O primitives."
      },
      {
        name: "QEMU Virtualization & Linux/Bash",
        category: "Systems",
        verifiedIn: ["VAI OS", "GraphRAG"],
        depth: "Core / Production",
        highlights: "Automated QEMU regression test harnesses validating memory boundaries, headless virtualization, and shell orchestration."
      }
    ]
  },
  {
    category: "AI, ML & Retrieval",
    description: "Hybrid vector + graph retrieval, local LLM deployment, multi-engine OCR, and computer vision.",
    skills: [
      {
        name: "GraphRAG (Neo4j + FAISS)",
        category: "AI / Retrieval",
        verifiedIn: ["Enterprise GraphRAG"],
        depth: "Core / Production",
        highlights: "Pairing FAISS vector search with Neo4j 2-hop graph expansion for zero-cloud hybrid semantic/knowledge-graph retrieval."
      },
      {
        name: "Local Offline LLMs (Gemma, GGUF)",
        category: "AI / Retrieval",
        verifiedIn: ["Enterprise GraphRAG", "Stock AI"],
        depth: "Core / Production",
        highlights: "Deploying offline 4-bit quantized Gemma local LLM inference with zero API cost and strict context token budgeting."
      },
      {
        name: "SentenceTransformers & Embeddings",
        category: "AI / Retrieval",
        verifiedIn: ["Enterprise GraphRAG"],
        depth: "Core / Production",
        highlights: "all-MiniLM-L6-v2 dense vector embeddings, inner product cosine similarity, and IVFFlat index acceleration."
      },
      {
        name: "Multi-Engine OCR (RapidOCR, Tesseract, PyMuPDF)",
        category: "AI / Retrieval",
        verifiedIn: ["Enterprise GraphRAG"],
        depth: "Core / Production",
        highlights: "Integrated multi-engine extraction pipeline with image contrast normalization, table extraction, and layout detection."
      },
      {
        name: "Computer Vision & Kinematics (MediaPipe, OpenCV)",
        category: "AI / Retrieval",
        verifiedIn: ["Hand Sign Translator", "Vector Dataset Maker"],
        depth: "Core / Production",
        highlights: "21-point spatial hand landmark extraction, 68-D kinematic angle and distance vectors, and scikit-learn Random Forest (92%+ accuracy)."
      }
    ]
  },
  {
    category: "Backend, Security & Developer Tools",
    description: "Client-side cryptography, RESTful APIs, graph visualizers, and testing suites.",
    skills: [
      {
        name: "Zero-Knowledge Cryptography (Argon2id / libsodium)",
        category: "Security",
        verifiedIn: ["Pradite"],
        depth: "Core / Production",
        highlights: "Client-side Key Derivation Function (KDF) using Argon2id compiled via libsodium WebAssembly for zero server credential exposure."
      },
      {
        name: "Encrypted Browser Storage (IndexedDB)",
        category: "Security",
        verifiedIn: ["Pradite"],
        depth: "Core / Production",
        highlights: "Encrypted client-side storage patterns ensuring user prompts and context caches remain encrypted at rest."
      },
      {
        name: "Edge Compute & Serverless (Cloudflare Workers, D1 & KV)",
        category: "Backend",
        verifiedIn: ["NerdLume"],
        depth: "Core / Production",
        highlights: "Cloudflare Workers edge routing, D1 relational SQLite persistence, KV distributed caching, sub-45ms TTFB."
      },
      {
        name: "Payment Gateways & Webhooks (Razorpay HMAC-SHA256)",
        category: "Backend",
        verifiedIn: ["NerdLume"],
        depth: "Core / Production",
        highlights: "Cryptographic signature validation, transactional webhook fulfillment, and recurring subscription lifecycle management."
      },
      {
        name: "FastAPI & RESTful APIs",
        category: "Backend",
        verifiedIn: ["Enterprise GraphRAG", "Stock AI"],
        depth: "Core / Production",
        highlights: "Asynchronous endpoints, Pydantic schemas, streaming responses, and OpenAPI specification contracts."
      },
      {
        name: "Cytoscape.js & NetworkX Graph Visualizers",
        category: "Backend",
        verifiedIn: ["Enterprise GraphRAG", "Stock AI"],
        depth: "Core / Production",
        highlights: "Interactive in-browser knowledge graph rendering, co-movement network clustering, and multi-hop node inspection."
      },
      {
        name: "Automated Testing & CI/CD (pytest, Git, GitHub)",
        category: "Tooling",
        verifiedIn: ["All Projects"],
        depth: "Core / Production",
        highlights: "35+ automated test suites covering unit, integration, memory isolation, and retrieval evaluation layers."
      }
    ]
  }
];
