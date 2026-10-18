import { ResearchDecisionItem } from '../types/portfolio';

export const researchDecisions: ResearchDecisionItem[] = [
  {
    id: "res-01",
    title: "16-Bit Real-Mode Segmented Memory Layout & IVT Allocation",
    project: "VAI Operating System",
    domain: "Kernel Architecture & Real-Mode Memory",
    decision: "Establish segmented physical addressing with dedicated 64KB segments, reserving low memory (0x0000:0x0000 - 0x0000:0x03FF) strictly for the BIOS Interrupt Vector Table (IVT).",
    context: "In 16-bit real-mode bare-metal x86 computing, virtual memory paging and hardware MMU protections do not exist. Operating system code, stacks, and application routines all share the same 1MB physical address space.",
    tradeOff: "Requires managing 64KB segmented memory boundaries (segment:offset calculation: (Segment << 4) + Offset) and careful stack placement, but enables direct zero-overhead bare-metal execution, immediate BIOS INT calls, and sub-second boot times.",
    citation: "Intel Corporation. IA-32 Intel Architecture Software Developer's Manual, Volume 1: Basic Architecture, Chapter 3: Real-Address Mode Memory Addressing.",
    implementationAnchor: "vai_os/boot/mbr.asm & vai_os/kernel/memory.asm"
  },
  {
    id: "res-02",
    title: "Hybrid Reciprocal Rank Fusion (RRF) over Vector-Only RAG",
    project: "Enterprise GraphRAG",
    domain: "Information Retrieval & Knowledge Graphs",
    decision: "Implement Reciprocal Rank Fusion uniting FAISS dense cosine similarity and Neo4j Cypher multi-hop graph neighborhood traversals.",
    context: "Pure vector embeddings excel at fuzzy thematic retrieval but fail completely on multi-hop relational questions (e.g., 'Find all suppliers linked to the parent company of the vendor evaluated in Audit Report 3'). Knowledge graphs excel at explicit relationships but struggle with semantic synonyms.",
    tradeOff: "Requires maintaining dual persistence stores (FAISS index + Neo4j graph database) and executing concurrent query decomposition, but completely eliminates retrieval blindspots and achieves 100% evidence-grounded answers.",
    citation: "Cormack, G. V., Clarke, C. L., & Buettcher, S. (2009). Reciprocal rank fusion outperforms pareto-optimal and top-k search methods. ACM SIGIR '09.",
    implementationAnchor: "final year project/Graphs/retrieval.py (HybridRanker)"
  },
  {
    id: "res-03",
    title: "Strict Chronological Walk-Forward vs. K-Fold Cross-Validation",
    project: "Stock AI Terminal",
    domain: "Quantitative Machine Learning",
    decision: "Mandate rolling-origin chronological walk-forward validation with zero lookahead leakage, rejecting randomized K-fold cross-validation.",
    context: "In non-stationary financial time-series, standard randomized K-fold cross-validation mixes future observations into training folds, producing artificially inflated test accuracies that catastrophically fail in real-world trading.",
    tradeOff: "Limits training set size to strictly preceding historical data and increases computational training time across multiple rolling folds, but guarantees empirical statistical validity and genuine out-of-sample predictability.",
    citation: "De Prado, M. L. (2018). Advances in Financial Machine Learning. John Wiley & Sons. Chapter 7: Cross-Validation in Finance.",
    implementationAnchor: "stock_ai_3/backend/app/backtesting/ & PROGRESS.md"
  },
  {
    id: "res-04",
    title: "68-D Kinematic Geometric Landmark Features over Raw RGB CNNs",
    project: "Hand Sign & ASL Recognition",
    domain: "Computer Vision & Kinematics",
    decision: "Extract 21 3D spatial landmarks via MediaPipe and calculate an illumination-invariant 68-dimensional geometric vector (wrist-normalized coordinates, 11 joint angles, 10 fingertip Euclidean distances, and finger fold states) classified by Random Forest.",
    context: "Raw RGB pixel convolutional neural networks require heavy GPU compute, exhibit high inference latency on consumer hardware, and overfit to specific background clutter, camera lighting, and skin tones.",
    tradeOff: "Requires custom trigonometric angle and distance calculations per frame, but slashes model file size to 3.2 MB, reduces inference latency to <50ms on standard CPUs, and yields >=90% accuracy invariant to lighting and user skin tone.",
    citation: "Lugaresi, C., et al. (2019). MediaPipe: A Framework for Building Perception Pipelines. arXiv:1906.08172.",
    implementationAnchor: "myprojects/handsign.py (extract_features assert len==68) & IF vs AI on OpenCV"
  },
  {
    id: "res-05",
    title: "Offline BM25 Keyword Scoring over Vector DBs for Local Agents",
    project: "Offline Roleplay AI",
    domain: "Autonomous Agents & Memory Systems",
    decision: "Use an offline BM25 keyword scoring algorithm over a 9-layer SQLite memory schema instead of heavy local vector embedding models.",
    context: "Terminal-native character agents running on consumer hardware must operate with zero cloud API dependencies and minimal RAM footprint while accurately recalling specific character names, historical plot items, and locations.",
    tradeOff: "Lacks semantic synonym matching across wildly divergent word choices, but executes with near-instant retrieval latency, uses <5MB of memory, requires zero PyTorch/vector dependencies, and provides exact keyword precision for character lore.",
    citation: "Robertson, S., & Zaragoza, H. (2009). The Probabilistic Relevance Framework: BM25 and Beyond. Foundations and Trends in Information Retrieval.",
    implementationAnchor: "offline_roleplay_ai/memory.py & session.py"
  },
  {
    id: "res-06",
    title: "VGA Mode 13h 256-Color Framebuffer over BIOS Text Mode 03h",
    project: "VAI Operating System",
    domain: "Low-Level Graphics & BIOS Drivers",
    decision: "Program VGA controller into Mode 13h (320x200 256-color linear framebuffer at segment 0xA000:0x0000) for graphical UI rendering rather than standard 80x25 text mode (INT 10h AH=00h AL=13h).",
    context: "Providing a responsive graphical user interface in a 16-bit real-mode OS requires pixel-addressable graphics while operating within strict 16-bit register limits and BIOS interrupt boundaries without 3D acceleration.",
    tradeOff: "Limits display resolution to 320x200 pixels and 256 indexed palette colors, but provides 64,000 bytes of contiguous video RAM accessible via 16-bit pointers with 60 FPS refresh rates and custom bitmap fonts.",
    citation: "Ferraro, R. F. (1994). Programmer's Guide to the EGA, VGA, and Super VGA Cards. Addison-Wesley. Chapter 5: Mode 13h Graphics.",
    implementationAnchor: "vai_os/kernel/vga.asm & vai_os/kernel/gui.asm"
  }
];
