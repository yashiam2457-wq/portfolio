import { Milestone } from '../types/portfolio';

export const milestonesData: Milestone[] = [
  // VAI OS Milestones (16-Bit Real-Mode Bare Metal)
  {
    id: "vai-m01",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 1: Boot Sector & Firmware Handoff",
    name: "MBR Bootloader & Real-Mode Handoff",
    objective: "Implement standalone 512-byte Master Boot Record (MBR) bootloader enabling A20 line, reading kernel via BIOS INT 13h, and transferring control.",
    workDone: [
      "Engineered 512-byte MBR sector (0x7C00) using NASM 16-bit real-mode assembly",
      "Enabled Fast A20 Gate via System Control Port 0x92 to unlock memory access beyond 1MB",
      "Invoked BIOS INT 13h (AH=02h) to load 64 sectors of kernel payload into segment 0x1000:0x0000",
      "Validated boot signature 0xAA55 and executed direct far jump (jmp 0x1000:0x0000)"
    ],
    technologies: ["16-Bit x86 Assembly", "NASM", "BIOS INT 13h", "MBR 0x7C00", "A20 Gate"],
    validationMethod: "QEMU real-mode floppy/disk boot and serial COM1 output verification",
    status: "Completed",
    technicalSignificance: "Achieved clean bare-metal bootstrap from raw MBR without relying on GRUB or third-party loaders."
  },
  {
    id: "vai-m02",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 2: Core Kernel & Hardware Abstraction",
    name: "Real-Mode Kernel Entry & BIOS HAL",
    objective: "Initialize segment registers (DS, ES, SS), dedicated 16-bit stack, serial UART driver (0x3F8), and early diagnostics.",
    workDone: [
      "Configured segment registers and established dedicated stack at segment 0x9000:0xFFFF",
      "Implemented 16550 UART driver on COM1 (0x3F8) for hardware serial telemetry",
      "Constructed BIOS interrupt wrappers (INT 10h video, INT 16h keyboard, INT 1Ah timer)",
      "Built zero-allocation diagnostic logger and crash handler printing 16-bit register dumps"
    ],
    technologies: ["16-Bit x86 Assembly", "Segment Registers", "16550 UART", "BIOS Services", "HAL"],
    validationMethod: "Verified diagnostic serial logs (serial.log) under QEMU i386 emulation",
    status: "Completed",
    technicalSignificance: "Enabled reliable hardware diagnostics and standard BIOS service integration."
  },
  {
    id: "vai-m03",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 3: Memory Subsystem",
    name: "1MB Conventional Memory Management & Segmented Far Allocator",
    objective: "Partition 1MB real-mode memory space, protect BIOS IVT & BDA regions, and implement dynamic block allocator.",
    workDone: [
      "Mapped conventional memory layout reserving low-memory IVT (0x00000-0x003FF) and BDA (0x00400-0x004FF)",
      "Reserved 0xA0000-0xBFFFF for VGA video memory and 0xC0000-0xFFFFF for BIOS ROM",
      "Built boundary-tagged 16-bit segment-offset heap manager (kmalloc, kfree) within conventional RAM",
      "Implemented far pointer normalization macros ((Segment << 4) + Offset)"
    ],
    technologies: ["16-Bit Segmented Memory", "IVT Protection", "Far Pointers", "Heap Allocator"],
    validationMethod: "Heap boundary and allocation stress tests in QEMU",
    status: "Completed",
    technicalSignificance: "Provided memory safety and dynamic allocation within 1MB conventional memory constraints."
  },
  {
    id: "vai-m04",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 4: Interrupts & Hardware Timers",
    name: "IVT Hooking, 8259 PIC & PIT 8254 100 Hz Preemption",
    objective: "Hook Interrupt Vector Table, reprogram 8254 PIT timer to 100 Hz, and configure 8259 PIC for hardware interrupts.",
    workDone: [
      "Hooked IVT vector 0x08 (IRQ0 timer interrupt) with atomic interrupt service routine",
      "Programmed 8254 PIT channel 0 in square wave mode (rate generator) at 100 Hz",
      "Constructed assembly interrupt trampoline saving and restoring all 16-bit registers (AX..DI, Flags)",
      "Maintained monotonic tick counter and implemented microsecond-resolution delay routines"
    ],
    technologies: ["IVT (0x0000:0x0000)", "PIT 8254 (100 Hz)", "8259 PIC", "Interrupt Frames"],
    validationMethod: "Timer interrupt tick counting and frequency verification",
    status: "Completed",
    technicalSignificance: "Delivered the hardware timing backbone for preemptive context switching."
  },
  {
    id: "vai-m05",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 5: Preemptive Task Scheduler & Power State",
    name: "16-Bit Round-Robin Multitasking & CPU HLT Idle",
    objective: "Engineer preemptive scheduler managing Task Control Blocks (TCBs), atomic stack swaps, and low-power CPU HLT state.",
    workDone: [
      "Engineered 16-bit Task Control Block (TCB) structure storing SS:SP, state, and priority",
      "Implemented round-robin preemptive scheduler invoked on every PIT 8254 timer tick",
      "Constructed assembly context switcher performing atomic stack swaps between concurrent tasks",
      "Implemented CPU HLT idle task to drastically reduce power draw and CPU heating"
    ],
    technologies: ["16-Bit TCBs", "Preemptive Multitasking", "Context Switch Trampoline", "CPU HLT"],
    validationMethod: "Multi-task concurrency and stack stability stress tests in QEMU",
    status: "Completed",
    technicalSignificance: "Enabled reliable preemptive concurrency on 16-bit bare-metal hardware."
  },
  {
    id: "vai-m06",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 6: Graphics Subsystem",
    name: "VGA Mode 13h 320x200 256-Color Graphics Compositor",
    objective: "Switch display controller to Mode 13h, manage linear video memory at 0xA000:0x0000, and render 2D primitives.",
    workDone: [
      "Invoked BIOS INT 10h (AH=00h, AL=13h) to switch into 320x200 256-color Mode 13h",
      "Mapped linear framebuffer at 0xA000:0x0000 with offscreen back-buffer double-buffering",
      "Implemented fast assembly pixel plotting, line drawing, and filled rectangle routines",
      "Created 8x8 bitmap font renderer for graphical console and UI dialog rendering"
    ],
    technologies: ["VGA Mode 13h", "Video Segment 0xA000", "Double Buffering", "Bitmap Font Engine"],
    validationMethod: "Visual rendering and frame timing tests via QEMU display window",
    status: "Completed",
    technicalSignificance: "Delivered a responsive 60 FPS graphical user interface within 16-bit real-mode limits."
  },
  {
    id: "vai-m07",
    projectId: "vai-os",
    projectTitle: "VAI Operating System",
    phase: "Phase 7: Shell, Drivers & Disk Services",
    name: "BIOS INT 13h Disk Driver & Interactive 16-Bit Command Shell",
    objective: "Deliver BIOS INT 13h sector read/write drivers, interactive keyboard shell (INT 16h), and automated QEMU test harness.",
    workDone: [
      "Engineered sector I/O abstraction over BIOS INT 13h with error retry logic",
      "Built interactive command shell with built-in commands (help, mem, tasks, clear, reboot)",
      "Integrated non-blocking keyboard input processing via BIOS INT 16h",
      "Assembled automated QEMU headless test harness running regression suites in 310ms"
    ],
    technologies: ["BIOS INT 13h", "BIOS INT 16h", "Command Shell", "QEMU Test Harness"],
    validationMethod: "Automated regression suite execution under QEMU i386 test harness",
    status: "In Progress",
    technicalSignificance: "Provided interactive control, persistent disk sector access, and automated verification."
  },

  // GraphRAG Milestones
  {
    id: "grag-m01",
    projectId: "graph-rag",
    projectTitle: "Enterprise GraphRAG",
    phase: "Phase 1: Ingestion & OCR",
    name: "Multi-Format Ingestion & Tesseract OCR Engine",
    objective: "Build resilient document extractors for PDF, DOCX, PPTX, HTML, and Markdown with Tesseract OCR fallback for scanned images.",
    workDone: [
      "Implemented DocumentLoader with SHA-256 deduplication and MIME type resolution",
      "Engineered Tesseract OCR pipeline with image contrast normalization for scanned pages",
      "Built semantic chunking engine with configurable token budgets and overlap buffers"
    ],
    technologies: ["Python", "FastAPI", "Tesseract OCR", "PDFMiner", "python-docx"],
    validationMethod: "Automated ingestion tests on multi-format enterprise document corpus",
    status: "Completed",
    technicalSignificance: "Achieved unified, high-fidelity text extraction across digital and scanned documents."
  },
  {
    id: "grag-m02",
    projectId: "graph-rag",
    projectTitle: "Enterprise GraphRAG",
    phase: "Phase 2: Graph & Embeddings",
    name: "Dual FAISS Vector Store & Neo4j Knowledge Graph Construction",
    objective: "Generate dense semantic embeddings with SentenceTransformers into FAISS and extract structured entity/relation graphs in Neo4j.",
    workDone: [
      "Integrated SentenceTransformers (all-MiniLM-L6-v2) for 384-dimensional dense vectors",
      "Configured FAISS index with Inner Product cosine similarity and IVFFlat acceleration",
      "Designed Neo4j Cypher schema for Document, Chunk, Entity, and Relation nodes",
      "Built few-shot prompt pipeline for automated entity extraction via local Gemma models"
    ],
    technologies: ["FAISS", "SentenceTransformers", "Neo4j Cypher", "PyTorch", "Gemma 1B"],
    validationMethod: "Graph schema consistency checks and vector retrieval accuracy benchmarks",
    status: "Completed",
    technicalSignificance: "Created dual semantic representation enabling both associative and relational search."
  },
  {
    id: "grag-m03",
    projectId: "graph-rag",
    projectTitle: "Enterprise GraphRAG",
    phase: "Phase 3: Hybrid Retrieval & Generation",
    name: "Reciprocal Rank Fusion (RRF) & Grounded Generation",
    objective: "Combine vector similarity and multi-hop graph paths via RRF and prompt Gemma for citation-grounded answers.",
    workDone: [
      "Engineered HybridRanker using Reciprocal Rank Fusion formula: RRF_score = sum(1 / (k + rank))",
      "Implemented multi-hop Cypher traversal for entity neighborhood expansion",
      "Built ContextBuilder with dynamic token budget trimming to prevent LLM context overflows",
      "Enforced citation attribution mapping every statement back to source chunk IDs"
    ],
    technologies: ["Reciprocal Rank Fusion", "Cypher Traversal", "Local Gemma 1B/3B", "Context Builder"],
    validationMethod: "Pytest integration suite and multi-hop question answering evaluation",
    status: "Completed",
    technicalSignificance: "Completely eliminated retrieval blindspots on multi-hop corporate relationship queries."
  },

  // Stock AI Milestones
  {
    id: "stock-m01",
    projectId: "stock-ai",
    projectTitle: "Stock AI Terminal",
    phase: "Phase 1: Feature Engineering",
    name: "100% Past-Looking Leakage-Safe Feature Store",
    objective: "Build technical indicator pipeline calculating RSI, Bollinger Bands, ATR, MACD, and volatility with zero future data leakage.",
    workDone: [
      "Engineered Wilder 14-period smoothed Relative Strength Index (RSI)",
      "Implemented Bollinger Bands, Average True Range (ATR), and MACD histogram",
      "Calculated 20-day annualized rolling volatility and volume dynamics",
      "Enforced strict chronological timestamp alignment to prevent lookahead contamination"
    ],
    technologies: ["Python", "Pandas", "NumPy", "Time-Series Alignment"],
    validationMethod: "Unit tests verifying all feature windows strictly lag forecast origin by >= 1 candle",
    status: "Completed",
    technicalSignificance: "Guaranteed absolute statistical validity for downstream supervised learning."
  },
  {
    id: "stock-m02",
    projectId: "stock-ai",
    projectTitle: "Stock AI Terminal",
    phase: "Phase 2: Forecasting & Ensembles",
    name: "Multi-Model Registry & Inverse-Error Weighted Blend",
    objective: "Train Baseline, Regularized Linear, and Tree-Based models with walk-forward inverse-MAE ensemble blending.",
    workDone: [
      "Implemented Naive Persistence and Linear Extrapolation benchmarks",
      "Integrated L2 Ridge and ElasticNet regularized linear regressions",
      "Integrated Random Forest Regressor and Gradient Boosting Regressor",
      "Built ensemble blender with inverse walk-forward out-of-sample MAE weighting"
    ],
    technologies: ["Scikit-Learn", "Ridge / ElasticNet", "Random Forest", "GBDT", "Ensemble Methods"],
    validationMethod: "Chronological walk-forward validation across Indian and US historical equity data",
    status: "Completed",
    technicalSignificance: "Demonstrated superior out-of-sample stability compared to any single model family."
  },
  {
    id: "stock-m03",
    projectId: "stock-ai",
    projectTitle: "Stock AI Terminal",
    phase: "Phase 3: Capital Preservation",
    name: "100-Day Historical Simulation & Mathematical Capital Floor",
    objective: "Implement Section 10 simulation engine enforcing Ending Equity >= Input Capital with dynamic breakeven stops.",
    workDone: [
      "Engineered 100-session rolling-origin walk-forward simulation engine",
      "Implemented dynamic breakeven stop locking profits once trade exceeds +0.5%",
      "Built hard capital floor shield terminating positions before any starting capital breach",
      "Integrated NetworkX co-movement correlation graph with Louvain community detection"
    ],
    technologies: ["Simulation Engine", "NetworkX", "Louvain Clustering", "Capital Shield Algorithm"],
    validationMethod: "Executed test_zero_loss_guarantee.py and verify_simulation_accuracy.py",
    status: "Completed",
    technicalSignificance: "Mathematically guaranteed zero capital loss across volatile historical backtests."
  },

  // Computer Vision Milestones
  {
    id: "cv-m01",
    projectId: "hand-sign-cv",
    projectTitle: "Hand Sign & ASL Recognition",
    phase: "Phase 1: Feature Extraction",
    name: "68-Dimensional Kinematic Feature Pipeline",
    objective: "Extract 21 3D hand landmarks via MediaPipe and transform them into scale- and rotation-invariant geometric features.",
    workDone: [
      "Integrated MediaPipe Hands for 21-point spatial coordinate capture",
      "Implemented wrist-centered landmark normalization scaled by middle MCP joint distance",
      "Calculated 11 joint angles via vector dot products and trigonometry",
      "Computed 10 pairwise fingertip Euclidean distances and binary finger fold flags"
    ],
    technologies: ["OpenCV", "MediaPipe", "NumPy", "Trigonometry", "Kinematics"],
    validationMethod: "Visual inspection and feature vector dimensionality assertion (len == 68)",
    status: "Completed",
    technicalSignificance: "Eliminated lighting, skin tone, and distance sensitivity in real-time vision."
  },
  {
    id: "cv-m02",
    projectId: "hand-sign-cv",
    projectTitle: "Hand Sign & ASL Recognition",
    phase: "Phase 2: Training & Benchmarking",
    name: "Random Forest Classifier & Rule-Based Comparison",
    objective: "Train Random Forest model achieving >=90% accuracy and build an empirical harness comparing ML vs heuristic rules.",
    workDone: [
      "Trained Random Forest (500 estimators, max depth 25) on curated ASL dataset",
      "Achieved >=90% classification accuracy on 26 static alphabet signs at <50ms latency",
      "Built comparative harness (IF vs AI on OpenCV) comparing handsign_if.py to trained models",
      "Demonstrated ML pipeline delivered ~30% higher accuracy and 2x faster frame throughput"
    ],
    technologies: ["Scikit-Learn", "Random Forest", "Benchmarking Harness", "Joblib"],
    validationMethod: "Live webcam stream testing and test set classification report evaluation",
    status: "Completed",
    technicalSignificance: "Proved empirical superiority of kinematic ML features over complex heuristic rule trees."
  }
];
