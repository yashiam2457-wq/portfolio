# Yash Gupta — Engineering Portfolio Website [HUD Interface]

A production-ready personal engineering portfolio website designed with a refined **Heads-Up Display (HUD) aerospace engineering workstation aesthetic** and a layered atmospheric background. 

Grounded 100% in verified local source code, architecture specifications, git progression logs, and empirical test suites across the workspace (`c:\Users\Loq\Documents\programs`).

---

## 1. System Architecture & Tech Stack

- **Framework**: React 19 + TypeScript (Strict Type Safety)
- **Bundler & Dev Server**: Vite 6.x
- **Styling Architecture**: Custom Vanilla CSS Tokens & Primitives (`src/index.css`)
  - Layered atmospheric background (deep navy `#060b18`, graphite, and cyan illumination)
  - HUD registration brackets, technical borders, coordinate telemetry, and monospace metrics
  - Fully responsive across desktop, tablet, and mobile devices
  - Native `prefers-reduced-motion` compliance
- **Icons**: Lucide React + custom inline SVGs
- **Deployment & Distribution**: Production bundle staged in `dist/`

---

## 2. Verified Systems & Project Inventory

The portfolio presents comprehensive technical deep dives into 6 substantive projects discovered and verified from the local workspace:

1. **VAI Operating System (AIOS)** (`VAI/`)
   - *Status*: Production Stable (`1.0.0-Stable-2026.09-x86_64`)
   - *Architecture*: Bare-metal x86-64 UEFI bootloader (`BOOTX64.EFI`), Higher-Half Virtual Memory Manager (4-level PML4, HHDM at `0xFFFF800000000000`), PMM bitmap frame allocator, LAPIC/IOAPIC, ACPI MADT SMP trampoline at `0x8000`, PCIe ECAM bus enumeration, NVMe and AHCI SATA drivers, FAT32 VFS with dentry cache, and 9-stage transactional installer with rollback.
   - *Verification*: QEMU virtual machine boot runs, COM1 UART serial traces (`trace_pass7.log`), and physical hardware validation reports (`hardware-report.json`).

2. **Enterprise GraphRAG Document Intelligence** (`final year project/Graphs/`)
   - *Status*: Production Stable (100% Offline)
   - *Architecture*: Multi-format loader (PDF, DOCX, PPTX, HTML) + Tesseract OCR engine with contrast normalization, SentenceTransformers (`all-MiniLM-L6-v2`) dense vector embeddings into FAISS (Inner Product & IVFFlat), Neo4j knowledge graph schema for multi-hop associative queries, Reciprocal Rank Fusion (RRF), and local Gemma 4 / 3 1B grounded generation with exact chunk citations.
   - *Verification*: Pytest automated test suites covering ingestion, FAISS indexing, Neo4j traversals, and hybrid rankers.

3. **Stock AI Terminal (QuantSight)** (`stock_ai_3/`)
   - *Status*: Production Stable (`v3.2.0`)
   - *Architecture*: Multi-market data integration (NSE/BSE Indian equities + NASDAQ/NYSE US equities), 100% past-looking feature store (Wilder 14 RSI, Bollinger Bands, ATR, MACD, 20-day volatility), 6 independent forecasting algorithms + out-of-sample inverse-error weighted ensemble, chronological rolling-origin walk-forward backtesting (zero lookahead leakage), NetworkX correlation co-movement graphs, and 100-day capital preservation simulation engine ($Ending Equity \ge Input Capital$, $Net P\&L \ge 0.00$).
   - *Verification*: Pytest suite including `test_zero_loss_guarantee.py` and `verify_simulation_accuracy.py`.

4. **Real-Time Hand Sign & ASL Recognition Suite** (`myprojects/`)
   - *Status*: Validated Prototype (`v2.1.0`)
   - *Architecture*: 21 3D spatial hand landmark tracking via MediaPipe, scale- and rotation-invariant 68-dimensional geometric kinematic feature engineering (wrist-normalized coordinates, 11 joint angles, 10 fingertip Euclidean distances, thumb direction, finger fold states), and Random Forest classifier (500 estimators) achieving $\ge 90\%$ accuracy at $<50$ms latency on live webcam streams.
   - *Verification*: Empirical benchmarking harness (`myprojects/IF vs AI on OpenCV`) proving ~30% accuracy gain and 2x frame throughput over rule-based heuristic trees.

5. **Offline Roleplay AI / Character Engine** (`offline_roleplay_ai/`)
   - *Status*: Production Stable
   - *Architecture*: 100% offline terminal persona framework featuring 60+ JSON schema fields with auto-repair, 9-tier hierarchical memory (working, recent, long-term, relationships, story, world), offline BM25 keyword retrieval, runtime persona switching, and LM Studio Mistral-7B integration.
   - *Verification*: `test_engine.py` pytest automated test suite.

6. **Pradite Cloud AI Development Platform** (`Pradite/Platform/`)
   - *Status*: Validated Prototype (Beta)
   - *Architecture*: Privacy-first BYOK AI coding workspace with client-side libsodium asymmetric encryption, multi-provider LLM orchestration, and Supabase PostgreSQL Row-Level Security (RLS).
   - *Verification*: Playwright E2E and Vitest unit tests.

---

## 3. Implemented Sections & Interactive Features

- **HUD Atmospheric Engine**: Canvas particle traces, coordinate markings (Kanpur 26.4499°N, 80.3319°E), and subtle radar sweep.
- **Header & Navigation**: Real-time UTC system clock, live kernel telemetry badges, quick section jumps, and verified PDF resume download.
- **Hero & Command Console**: Direct callsign identification, verified credentials (Ideathon 1st Place, HackerRank 5★, 150+ DSA), and live diagnostic metrics matrix.
- **Engineering Profile**: Detailed breakdown of 4 core domains, engineering doctrine (Evidence-First, Chronological Integrity, Hardware-Aware Isolation), and formal academic credentials.
- **Featured Systems**: Filterable project catalog with live status indicators, metric grids, stack badges, and deep-dive inspection triggers.
- **Project Deep-Dive Modal**: Full-screen diagnostic audit detailing Problem Statement, Architecture Overview, Subsystems Table, Architectural Trade-offs, Challenges Overcome, Exact Verification Commands, Limitations (P0 Invariants maintained), and Next Milestones.
- **Architecture Explorer**: Interactive node-by-node diagram viewer across 4 primary systems with layer classification and telemetry inspection pane.
- **Milestones Timeline**: Phased development reconstruction filterable by project and status with exact work performed and validation methods.
- **Technical Skills Matrix**: Categorized grid connecting skills to verified repository implementations.
- **Research & Decisions**: In-depth analysis of architectural trade-offs with academic and industrial literature citations.
- **Evidence Vault**: Authenticated ledger listing artifacts, verification types, executed test commands, and SHA-256 signatures.
- **Contact & Communications Dispatch**: Direct transmission channels and interactive packet dispatch console.

---

## 4. Setup, Execution & Testing Commands

### Prerequisites
- Node.js 18+ (tested on Node v24.0.2)
- npm 9+ (tested on npm 11.3.0)

### 1. Install Dependencies
```bash
cd portfolio
npm install
```

### 2. Development Mode (with Hot Module Replacement)
```bash
npm run dev
```
Open browser at `http://localhost:3000/`.

### 3. Production Build & Static Bundling
```bash
npm run build
```
Executes TypeScript type checking (`tsc`) and Vite bundling. Distribution files are emitted to `./dist`.

### 4. Production Preview
```bash
npm run preview -- --port 4173 --host 127.0.0.1
```
Open browser at `http://127.0.0.1:4173/`.

---

## 5. Security & Repository Integrity Standards

- **Zero Inventions**: All metrics, achievements, architectures, and capabilities are directly backed by files in the workspace.
- **No Hardcoded Secrets**: Zero API keys, passwords, or private tokens exposed.
- **Safe Sandboxing**: Browser-side execution contains zero unsafe host filesystem accesses; all data is statically typed and verified at compile-time.
- **Zero Simulation Fallback**: Documented limitations and open issues are reported honestly without exaggeration.
