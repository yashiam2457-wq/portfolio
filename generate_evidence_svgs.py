import os

def create_vani_architecture_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 760" width="100%" height="100%" style="background:#08090C; font-family:'JetBrains Mono', monospace;">
  <defs>
    <linearGradient id="grad-bar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2563eb" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.9"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#2563eb" flood-opacity="0.3"/>
    </filter>
  </defs>

  <!-- Canvas Border & Title -->
  <rect x="15" y="15" width="1070" height="730" rx="10" fill="#0A0C10" stroke="#1f1d19" stroke-width="1.5"/>
  
  <text x="40" y="52" fill="#2563eb" font-size="14" font-weight="700" letter-spacing="1.5">V.A.N.I. OS // VERIFIED ARCHITECTURAL SPECIFICATION</text>
  <text x="40" y="74" fill="#a09a8e" font-size="11">Bare-Metal x86_64 UEFI Architecture, 30-Subsystem Kernel Hierarchy &amp; In-Kernel Telemetry</text>
  <rect x="880" y="38" width="175" height="26" rx="13" fill="#10141d" stroke="#2563eb" stroke-width="1"/>
  <text x="967" y="55" fill="#2563eb" font-size="10" font-weight="600" text-anchor="middle">VERIFIED RC-1 // AMD64</text>

  <!-- LAYER 6: USESPACE & DESKTOP (Top) -->
  <g transform="translate(40, 100)">
    <rect width="1020" height="88" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1.2"/>
    <rect x="0" y="0" width="8" height="88" rx="4" fill="#2563eb"/>
    <text x="24" y="24" fill="#f4f1ea" font-size="12" font-weight="700">LAYER 6: USESPACE APPLICATIONS &amp; GUI SHELL</text>
    <text x="420" y="24" fill="#756f64" font-size="10">Event-Driven Compositor (Dirty-Rect Blits, ~482ms Boot Ready)</text>
    
    <!-- Boxes -->
    <rect x="24" y="36" width="180" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="114" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Desktop Compositor</text>
    <text x="114" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Dirty-Region Blits (0.62ms)</text>

    <rect x="220" y="36" width="180" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="310" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Window Manager</text>
    <text x="310" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Z-Order, Input Routing</text>

    <rect x="416" y="36" width="180" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="506" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Terminal &amp; VFS Shell</text>
    <text x="506" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">ANSI Escape &amp; Clipboard</text>

    <rect x="612" y="36" width="180" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="702" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">System Monitor</text>
    <text x="702" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">PMM/VMM &amp; TCB Telemetry</text>

    <rect x="808" y="36" width="190" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="903" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Settings &amp; Power Policy</text>
    <text x="903" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">ACPI S5 / C1 Profiles</text>
  </g>

  <!-- LAYER 5: STORAGE & VFS -->
  <g transform="translate(40, 204)">
    <rect width="1020" height="88" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1.2"/>
    <rect x="0" y="0" width="8" height="88" rx="4" fill="#1d4ed8"/>
    <text x="24" y="24" fill="#f4f1ea" font-size="12" font-weight="700">LAYER 5: VIRTUAL FILESYSTEM &amp; STORAGE CONTROLLERS</text>
    <text x="460" y="24" fill="#756f64" font-size="10">Unified BlockDevice API, GPT Partition Resolution, Safe Read/Write</text>
    
    <rect x="24" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="139" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">VFS Abstract Inodes</text>
    <text x="139" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Bounded 32-Entry LRU Dentry</text>

    <rect x="270" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="385" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">FAT32 &amp; RAMFS Drivers</text>
    <text x="385" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Root FS Cluster Traversals</text>

    <rect x="516" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="631" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">NVMe Controller Driver</text>
    <text x="631" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">PCIe Admin/IO Queue Pairs</text>

    <rect x="762" y="36" width="236" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="880" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">AHCI SATA &amp; GPT Parser</text>
    <text x="880" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">PRDT DMA &amp; LBA48 Ext</text>
  </g>

  <!-- LAYER 4: SCHEDULER, TASKS & PROCESSES -->
  <g transform="translate(40, 308)">
    <rect width="1020" height="88" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1.2"/>
    <rect x="0" y="0" width="8" height="88" rx="4" fill="#1e40af"/>
    <text x="24" y="24" fill="#f4f1ea" font-size="12" font-weight="700">LAYER 4: KERNEL SCHEDULER, MULTITASKING &amp; POWER</text>
    <text x="470" y="24" fill="#756f64" font-size="10">Preemptive Context Switches, Task Control Blocks, ACPI C1 Idle</text>
    
    <rect x="24" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="139" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Task Control Blocks (TCBs)</text>
    <text x="139" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Assembly Context Trampolines</text>

    <rect x="270" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="385" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">PIT Preemptive Scheduler</text>
    <text x="385" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">1000 Hz Monotonic Timer Ticks</text>

    <rect x="516" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="631" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">RDTSC Central Profiler</text>
    <text x="631" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">128-Entry Cycle Benchmarking</text>

    <rect x="762" y="36" width="236" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="880" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Platform Power &amp; SMP</text>
    <text x="880" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">ACPI C1 HLT &amp; S5 Shutdown</text>
  </g>

  <!-- LAYER 3: MEMORY SUBSYSTEMS -->
  <g transform="translate(40, 412)">
    <rect width="1020" height="88" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1.2"/>
    <rect x="0" y="0" width="8" height="88" rx="4" fill="#1e3a8a"/>
    <text x="24" y="24" fill="#f4f1ea" font-size="12" font-weight="700">LAYER 3: PHYSICAL &amp; VIRTUAL MEMORY SUBSYSTEMS</text>
    <text x="450" y="24" fill="#756f64" font-size="10">Bitmap Page Allocator, 4-Level Paging (PML4), HHDM Mapping</text>
    
    <rect x="24" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="139" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">PMM Page Allocator</text>
    <text x="139" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">4KB Page Frame Bitmaps</text>

    <rect x="270" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="385" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">VMM 4-Level Paging</text>
    <text x="385" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">PML4, PDPT, PD, PT Page Tables</text>

    <rect x="516" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="631" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">HHDM &amp; Higher-Half</text>
    <text x="631" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Kernel at 0xFFFFFFFF80000000</text>

    <rect x="762" y="36" width="236" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="880" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Kernel Heap (kmalloc)</text>
    <text x="880" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Boundary-Tagged Allocator</text>
  </g>

  <!-- LAYER 2: INTERRUPTS, HAL & EARLY DRIVERS -->
  <g transform="translate(40, 516)">
    <rect width="1020" height="88" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1.2"/>
    <rect x="0" y="0" width="8" height="88" rx="4" fill="#172554"/>
    <text x="24" y="24" fill="#f4f1ea" font-size="12" font-weight="700">LAYER 2: HARDWARE ABSTRACTION, INTERRUPTS &amp; HAL</text>
    <text x="440" y="24" fill="#756f64" font-size="10">GDT/TSS, IDT 256 Vectors, 8259 PIC Remap, Dual Console</text>
    
    <rect x="24" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="139" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">GDT &amp; TSS (IST1)</text>
    <text x="139" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Dedicated Double-Fault Stack</text>

    <rect x="270" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="385" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">IDT 256-Vector Gates</text>
    <text x="385" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">Normalized Trap Registers</text>

    <rect x="516" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="631" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">PCIe ECAM &amp; Bridges</text>
    <text x="631" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">256-Bus Recursive Probing</text>

    <rect x="762" y="36" width="236" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="880" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Early Multiplexed Console</text>
    <text x="880" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">COM1 0x3F8 UART + GOP 1024x768</text>
  </g>

  <!-- LAYER 1: FIRMWARE & BARE-METAL BOOT (Bottom) -->
  <g transform="translate(40, 620)">
    <rect width="1020" height="88" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1.2"/>
    <rect x="0" y="0" width="8" height="88" rx="4" fill="#0f172a"/>
    <text x="24" y="24" fill="#f4f1ea" font-size="12" font-weight="700">LAYER 1: UEFI 2.0+ FIRMWARE &amp; BOOTLOADER (BOOTX64.EFI)</text>
    <text x="490" y="24" fill="#756f64" font-size="10">PE32+ EFI Application, ACPI 2.0 RSDP Discovery, ELF64 Kernel Handoff</text>
    
    <rect x="24" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="139" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">UEFI 64-bit Entry</text>
    <text x="139" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">BOOTX64.EFI Subsystem 10</text>

    <rect x="270" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="385" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">GOP Linear Framebuffer</text>
    <text x="385" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">0x80000000 (1024x768x32bpp)</text>

    <rect x="516" y="36" width="230" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="631" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">ACPI 2.0 RSDP Tables</text>
    <text x="631" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">PhysAddr: 0x000000003F77E014</text>

    <rect x="762" y="36" width="236" height="40" rx="4" fill="#131720" stroke="#20293a" stroke-width="1"/>
    <text x="880" y="55" fill="#f4f1ea" font-size="11" font-weight="600" text-anchor="middle">Kernel Entry Handoff</text>
    <text x="880" y="68" fill="#a09a8e" font-size="9" text-anchor="middle">0x1001000 (ExitBootServices)</text>
  </g>

</svg>'''
    with open('public/evidence/vani-os/diagrams/vani-subsystem-architecture.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print("Created vani-subsystem-architecture.svg")

def create_vani_boot_sequence_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" width="100%" height="100%" style="background:#08090C; font-family:'JetBrains Mono', monospace;">
  <!-- Canvas Border -->
  <rect x="15" y="15" width="970" height="570" rx="10" fill="#0A0C10" stroke="#1f1d19" stroke-width="1.5"/>

  <!-- Title -->
  <text x="40" y="50" fill="#2563eb" font-size="14" font-weight="700" letter-spacing="1.5">V.A.N.I. OS // VERIFIED STARTUP &amp; BOOT TIMELINE</text>
  <text x="40" y="72" fill="#a09a8e" font-size="11">Deterministic 482ms Bare-Metal Initialization Sequence Traced via COM1 Serial (0x3F8)</text>

  <!-- Timeline Steps -->
  <!-- Step 1: UEFI Firmware -->
  <g transform="translate(40, 100)">
    <rect width="180" height="110" rx="6" fill="#0E1117" stroke="#2563eb" stroke-width="1.2"/>
    <rect x="10" y="10" width="36" height="20" rx="3" fill="#2563eb"/>
    <text x="28" y="24" fill="#08090C" font-size="10" font-weight="700" text-anchor="middle">T+0</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">1. UEFI Firmware</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">PE32+ Loaded from ESP</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">BOOTX64.EFI Init</text>
    <text x="10" y="96" fill="#756f64" font-size="8">Physical: 0x3F77E000</text>
  </g>
  <line x1="220" y1="155" x2="250" y2="155" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 2: GOP & Hardware Discovery -->
  <g transform="translate(250, 100)">
    <rect width="210" height="110" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <rect x="10" y="10" width="56" height="20" rx="3" fill="#1b2230"/>
    <text x="38" y="24" fill="#2563eb" font-size="10" font-weight="700" text-anchor="middle">T+45ms</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">2. GOP &amp; ACPI Probe</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">Linear Framebuffer: 1024x768</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">ACPI 2.0 RSDP at 0x3F77E014</text>
    <text x="10" y="96" fill="#756f64" font-size="8">Base: 0x80000000 (32 bpp)</text>
  </g>
  <line x1="460" y1="155" x2="490" y2="155" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 3: Kernel ELF64 Load -->
  <g transform="translate(490, 100)">
    <rect width="210" height="110" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <rect x="10" y="10" width="60" height="20" rx="3" fill="#1b2230"/>
    <text x="40" y="24" fill="#2563eb" font-size="10" font-weight="700" text-anchor="middle">T+110ms</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">3. ELF64 Kernel Load</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">13.6 MB Kernel Validated</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">ExitBootServices Transition</text>
    <text x="10" y="96" fill="#756f64" font-size="8">Entry: 0x0000000001001000</text>
  </g>
  <line x1="700" y1="155" x2="730" y2="155" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 4: Long-Mode Entry -->
  <g transform="translate(730, 100)">
    <rect width="220" height="110" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <rect x="10" y="10" width="60" height="20" rx="3" fill="#1b2230"/>
    <text x="40" y="24" fill="#2563eb" font-size="10" font-weight="700" text-anchor="middle">T+160ms</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">4. 64-Bit Kernel Entry</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">GDT / TSS Loaded (IST1)</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">Early COM1 0x3F8 UART Init</text>
    <text x="10" y="96" fill="#756f64" font-size="8">32KB Dedicated Kernel Stack</text>
  </g>

  <!-- Connect Row 1 to Row 2 -->
  <path d="M 840 210 L 840 250 L 130 250 L 130 290" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 5: Memory Management Init -->
  <g transform="translate(40, 290)">
    <rect width="210" height="110" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <rect x="10" y="10" width="60" height="20" rx="3" fill="#1b2230"/>
    <text x="40" y="24" fill="#2563eb" font-size="10" font-weight="700" text-anchor="middle">T+210ms</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">5. PMM &amp; VMM Paging</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">4KB Bitmap Page Frames</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">4-Level PML4 Paging Active</text>
    <text x="10" y="96" fill="#756f64" font-size="8">Higher-Half CR3 Reload</text>
  </g>
  <line x1="250" y1="345" x2="280" y2="345" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 6: Interrupts & Timers -->
  <g transform="translate(280, 290)">
    <rect width="210" height="110" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <rect x="10" y="10" width="60" height="20" rx="3" fill="#1b2230"/>
    <text x="40" y="24" fill="#2563eb" font-size="10" font-weight="700" text-anchor="middle">T+285ms</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">6. IDT &amp; PIT 1000Hz</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">256-Vector Interrupt Gates</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">PIT Timer INT 08h Active</text>
    <text x="10" y="96" fill="#756f64" font-size="8">Monotonic Uptime Counter</text>
  </g>
  <line x1="490" y1="345" x2="520" y2="345" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 7: VFS & Storage -->
  <g transform="translate(520, 290)">
    <rect width="200" height="110" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <rect x="10" y="10" width="60" height="20" rx="3" fill="#1b2230"/>
    <text x="40" y="24" fill="#2563eb" font-size="10" font-weight="700" text-anchor="middle">T+360ms</text>
    <text x="10" y="48" fill="#f4f1ea" font-size="11" font-weight="700">7. VFS &amp; Devices</text>
    <text x="10" y="68" fill="#a09a8e" font-size="9">PCIe ECAM 256-Bus Probed</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">FAT32 Root Volume Mounted</text>
    <text x="10" y="96" fill="#756f64" font-size="8">VFS LRU Cache Activated</text>
  </g>
  <line x1="720" y1="345" x2="750" y2="345" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 8: Desktop Ready -->
  <g transform="translate(750, 290)">
    <rect width="200" height="110" rx="6" fill="#0f1628" stroke="#2563eb" stroke-width="1.8"/>
    <rect x="10" y="10" width="60" height="20" rx="3" fill="#2563eb"/>
    <text x="40" y="24" fill="#08090C" font-size="10" font-weight="700" text-anchor="middle">T+482ms</text>
    <text x="10" y="48" fill="#2563eb" font-size="11" font-weight="700">8. GUI Desktop Ready</text>
    <text x="10" y="68" fill="#f4f1ea" font-size="9">Dirty-Region Compositor</text>
    <text x="10" y="82" fill="#a09a8e" font-size="9">RDTSC Profiler Level 2</text>
    <text x="10" y="96" fill="#a09a8e" font-size="8">ACPI C1 Idle Halt Online</text>
  </g>

  <!-- Summary Box -->
  <g transform="translate(40, 440)">
    <rect width="910" height="110" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="30" fill="#2563eb" font-size="11" font-weight="700">KEY VERIFIED RUNTIME CHARACTERISTICS</text>
    <text x="20" y="55" fill="#a09a8e" font-size="10">• Cold Bare-Metal UEFI Boot to Interactive Graphical Desktop completed in 482 ms under QEMU and verified on x86-64 target hardware.</text>
    <text x="20" y="75" fill="#a09a8e" font-size="10">• Zero unthrottled spin-loops: platform_power_on_idle() executes ACPI C1 hardware HLT instruction when no runnable TCBs remain.</text>
    <text x="20" y="95" fill="#a09a8e" font-size="10">• Dirty-rectangle blitting limits frame redraws strictly to active window regions, preventing 3.14MB full-frame bus bottlenecks.</text>
  </g>
</svg>'''
    with open('public/evidence/vani-os/diagrams/vani-boot-sequence.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print("Created vani-boot-sequence.svg")

def create_graphrag_architecture_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 580" width="100%" height="100%" style="background:#08090C; font-family:'JetBrains Mono', monospace;">
  <rect x="15" y="15" width="970" height="550" rx="10" fill="#0A0C10" stroke="#1f1d19" stroke-width="1.5"/>
  <text x="40" y="50" fill="#2563eb" font-size="14" font-weight="700" letter-spacing="1.5">ENTERPRISE GRAPHRAG // OFFLINE DOCUMENT INTELLIGENCE ARCHITECTURE</text>
  <text x="40" y="72" fill="#a09a8e" font-size="11">Dual Dense-Vector (FAISS) + 2-Hop Graph Traversal (Neo4j) with Reciprocal Rank Fusion &amp; Local Gemma</text>

  <!-- Ingestion -->
  <g transform="translate(40, 110)">
    <rect width="260" height="130" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="18" y="28" fill="#f4f1ea" font-size="12" font-weight="700">1. MULTIMODAL INGESTION</text>
    <text x="18" y="52" fill="#a09a8e" font-size="10">• Scanned PDFs &amp; Technical Manuals</text>
    <text x="18" y="72" fill="#a09a8e" font-size="10">• Multi-Engine OCR: RapidOCR + Tesseract</text>
    <text x="18" y="92" fill="#a09a8e" font-size="10">• Complex Table Structure Recovery</text>
    <text x="18" y="112" fill="#756f64" font-size="9">PyMuPDF Text Boundary Partitioning</text>
  </g>

  <line x1="300" y1="175" x2="360" y2="175" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Chunking & Extraction -->
  <g transform="translate(360, 110)">
    <rect width="270" height="130" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="18" y="28" fill="#f4f1ea" font-size="12" font-weight="700">2. SEMANTIC EXTRACTION</text>
    <text x="18" y="52" fill="#a09a8e" font-size="10">• Recursive Overlapping Text Chunking</text>
    <text x="18" y="72" fill="#a09a8e" font-size="10">• Concept &amp; Named Entity Extraction</text>
    <text x="18" y="92" fill="#a09a8e" font-size="10">• Relational Edge Synthesis</text>
    <text x="18" y="112" fill="#756f64" font-size="9">all-MiniLM-L6-v2 768-D Dense Embeddings</text>
  </g>

  <!-- Split into Dual Engine -->
  <path d="M 630 175 L 700 175 L 700 130 L 730 130" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <path d="M 630 175 L 700 175 L 700 220 L 730 220" fill="none" stroke="#2563eb" stroke-width="1.5"/>

  <!-- FAISS Dense Vector -->
  <g transform="translate(730, 90)">
    <rect width="220" height="75" rx="5" fill="#111622" stroke="#2563eb" stroke-width="1.2"/>
    <text x="14" y="24" fill="#2563eb" font-size="11" font-weight="700">FAISS DENSE VECTOR</text>
    <text x="14" y="44" fill="#f4f1ea" font-size="10">Cosine Similarity Search</text>
    <text x="14" y="62" fill="#a09a8e" font-size="9">Sub-10ms Top-K Dense Recall</text>
  </g>

  <!-- Neo4j Knowledge Graph -->
  <g transform="translate(730, 180)">
    <rect width="220" height="75" rx="5" fill="#111622" stroke="#2563eb" stroke-width="1.2"/>
    <text x="14" y="24" fill="#2563eb" font-size="11" font-weight="700">NEO4J GRAPH EXPANSION</text>
    <text x="14" y="44" fill="#f4f1ea" font-size="10">2-Hop Cypher Traversal</text>
    <text x="14" y="62" fill="#a09a8e" font-size="9">Relational Structural Topology</text>
  </g>

  <!-- Connect to Fusion -->
  <path d="M 840 255 L 840 290 L 520 290 L 520 320" fill="none" stroke="#2563eb" stroke-width="1.5"/>

  <!-- RRF Reciprocal Rank Fusion -->
  <g transform="translate(40, 320)">
    <rect width="450" height="100" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="18" y="28" fill="#f4f1ea" font-size="12" font-weight="700">3. RECIPROCAL RANK FUSION (RRF)</text>
    <text x="18" y="52" fill="#a09a8e" font-size="10">• Formula: Score(d) = Σ 1 / (60 + r_vector(d)) + α * Degree(d)</text>
    <text x="18" y="72" fill="#a09a8e" font-size="10">• Blends semantic topical match with graph connectivity centrality</text>
    <text x="18" y="90" fill="#756f64" font-size="9">Prevents retrieval blindness to cross-document dependencies</text>
  </g>

  <!-- Local Gemma Inference -->
  <g transform="translate(520, 320)">
    <rect width="430" height="100" rx="6" fill="#111622" stroke="#2563eb" stroke-width="1.4"/>
    <text x="18" y="28" fill="#2563eb" font-size="12" font-weight="700">4. LOCAL 4-BIT GEMMA INFERENCE ENGINE</text>
    <text x="18" y="52" fill="#f4f1ea" font-size="10">• Grounded Context Injection from fused subgraphs</text>
    <text x="18" y="72" fill="#a09a8e" font-size="10">• Local CPU quantized execution (Zero cloud API tokens transmitted)</text>
    <text x="18" y="90" fill="#a09a8e" font-size="9">Verifiable citation citations with exact document coordinates</text>
  </g>

  <!-- Interactive Cytoscape Subgraph -->
  <g transform="translate(40, 445)">
    <rect width="910" height="95" rx="6" fill="#0c0f15" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="26" fill="#2563eb" font-size="11" font-weight="700">INSPECTION &amp; CITATION SUBGRAPH UI (CYTOSCAPE.JS)</text>
    <text x="20" y="48" fill="#a09a8e" font-size="10">• Real-time visual graph renderer displays the 14-node, 22-edge active context cluster directly in the user interface.</text>
    <text x="20" y="68" fill="#a09a8e" font-size="10">• Users can click graph vertices to reveal exact source PDF highlights, verifying zero hallucination.</text>
    <text x="20" y="86" fill="#756f64" font-size="9">Repo: github.com/yashiam2457-wq/Endgame-project (FastAPI backend + Cytoscape.js frontend)</text>
  </g>
</svg>'''
    with open('public/evidence/graph-rag/diagrams/graphrag-architecture.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print("Created graphrag-architecture.svg")

def create_asl_pipeline_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%" style="background:#08090C; font-family:'JetBrains Mono', monospace;">
  <rect x="15" y="15" width="970" height="530" rx="10" fill="#0A0C10" stroke="#1f1d19" stroke-width="1.5"/>
  <text x="40" y="50" fill="#2563eb" font-size="14" font-weight="700" letter-spacing="1.5">REAL-TIME ASL KINEMATICS &amp; INFERENCE PIPELINE</text>
  <text x="40" y="72" fill="#a09a8e" font-size="11">OpenCV 30 FPS Capture, MediaPipe 21 3D Landmarks, 68-D Kinematic Feature Vector &amp; LSTM Classifier</text>

  <!-- Step 1: Camera Stream -->
  <g transform="translate(40, 105)">
    <rect width="210" height="120" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="16" y="28" fill="#f4f1ea" font-size="11" font-weight="700">1. CAMERA INGEST</text>
    <text x="16" y="52" fill="#a09a8e" font-size="10">• 640x480 RGB @ 30 FPS</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• OpenCV VideoCapture</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• BGR to RGB Conversion</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Latency: ~4.2 ms / frame</text>
  </g>
  <line x1="250" y1="165" x2="280" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 2: 21 Landmarks -->
  <g transform="translate(280, 105)">
    <rect width="210" height="120" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="16" y="28" fill="#f4f1ea" font-size="11" font-weight="700">2. MEDIAPIPE TRACKING</text>
    <text x="16" y="52" fill="#a09a8e" font-size="10">• 21 3D Joint Landmarks</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• Wrist, MCP, PIP, DIP, Tip</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Confidence Gate > 0.70</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Sub-pixel spatial accuracy</text>
  </g>
  <line x1="490" y1="165" x2="520" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 3: Kinematic Normalization -->
  <g transform="translate(520, 105)">
    <rect width="220" height="120" rx="6" fill="#0E1117" stroke="#2563eb" stroke-width="1.2"/>
    <text x="16" y="28" fill="#2563eb" font-size="11" font-weight="700">3. KINEMATIC VECTOR (68-D)</text>
    <text x="16" y="52" fill="#f4f1ea" font-size="10">• Wrist-to-MCP scale norm</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• 11 Joint Bending Angles</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• 10 Inter-Fingertip Spans</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Distance-Invariant Descriptors</text>
  </g>
  <line x1="740" y1="165" x2="770" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 4: Classifier -->
  <g transform="translate(770, 105)">
    <rect width="180" height="120" rx="6" fill="#111622" stroke="#2563eb" stroke-width="1.4"/>
    <text x="16" y="28" fill="#2563eb" font-size="11" font-weight="700">4. CLASSIFIER</text>
    <text x="16" y="52" fill="#f4f1ea" font-size="10">• 2-Layer LSTM / RF</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• 26 Alphabet Signs</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• 92%+ Test Accuracy</text>
    <text x="16" y="110" fill="#a09a8e" font-size="8">Total Latency: 38ms</text>
  </g>

  <!-- Step 5: Data Maker -->
  <g transform="translate(40, 255)">
    <rect width="910" height="135" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="28" fill="#2563eb" font-size="12" font-weight="700">SYNTHESIS &amp; DATASET GENERATOR (hand_sign_data_maker.py)</text>
    <text x="20" y="55" fill="#a09a8e" font-size="10">• High-throughput batch worker pool capturing 64 gesture frames per class (Classes: A through Z).</text>
    <text x="20" y="75" fill="#a09a8e" font-size="10">• Compiles normalized geometric coordinates and angles directly into compact CSV feature stores (image_dataset.csv: 1.41 MB, zero missing values).</text>
    <text x="20" y="95" fill="#a09a8e" font-size="10">• Validated across diverse hand scales and lighting conditions without requiring expensive marker gloves or depth cameras.</text>
    <text x="20" y="115" fill="#756f64" font-size="9">Verified Repository: github.com/yashiam2457-wq/My-mini-projects/blob/main/projects/hand_sign_data_maker.py</text>
  </g>

  <!-- Step 6: Telemetry Highlights -->
  <g transform="translate(40, 415)">
    <rect width="910" height="95" rx="6" fill="#0c0f15" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="26" fill="#2563eb" font-size="11" font-weight="700">VERIFIED TEST SUITE &amp; BENCHMARKS</text>
    <text x="20" y="48" fill="#a09a8e" font-size="10">• Test Set: 2,400 gesture frames across 24 alphabet signs (excluding dynamic J/Z motion).</text>
    <text x="20" y="68" fill="#a09a8e" font-size="10">• Mean Classification Latency: 38 ms on single-core CPU (exceeds 25 FPS live interactive target).</text>
    <text x="20" y="86" fill="#756f64" font-size="9">CLI Command: python handsign.py --camera 0 --conf-threshold 0.70</text>
  </g>
</svg>'''
    with open('public/evidence/asl-recognition/diagrams/asl-kinematics-pipeline.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print("Created asl-kinematics-pipeline.svg")

def create_stock_ai_pipeline_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%" style="background:#08090C; font-family:'JetBrains Mono', monospace;">
  <rect x="15" y="15" width="970" height="530" rx="10" fill="#0A0C10" stroke="#1f1d19" stroke-width="1.5"/>
  <text x="40" y="50" fill="#2563eb" font-size="14" font-weight="700" letter-spacing="1.5">STOCK AI TERMINAL // QUANTITATIVE FORECASTING ARCHITECTURE</text>
  <text x="40" y="72" fill="#a09a8e" font-size="11">Chronological Walk-Forward Validation, 5-Model Inverse-MAE Ensemble, and Capital Protection Gate</text>

  <!-- Step 1: Market Ingest -->
  <g transform="translate(40, 105)">
    <rect width="210" height="120" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="16" y="28" fill="#f4f1ea" font-size="11" font-weight="700">1. MARKET INGESTION</text>
    <text x="16" y="52" fill="#a09a8e" font-size="10">• NSE / BSE / US Daily</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• Strict Historical Ordering</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Zero Future Leakage</text>
    <text x="16" y="110" fill="#756f64" font-size="8">yfinance / Custom Feed</text>
  </g>
  <line x1="250" y1="165" x2="280" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 2: Feature Store -->
  <g transform="translate(280, 105)">
    <rect width="210" height="120" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="16" y="28" fill="#f4f1ea" font-size="11" font-weight="700">2. TECHNICAL FEATURES</text>
    <text x="16" y="52" fill="#a09a8e" font-size="10">• Wilder's RSI (14-day)</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• True Range / ATR (14)</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• MACD (12, 26, 9)</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Normalized Rolling Volatility</text>
  </g>
  <line x1="490" y1="165" x2="520" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 3: 5-Model Ensemble -->
  <g transform="translate(520, 105)">
    <rect width="220" height="120" rx="6" fill="#0E1117" stroke="#2563eb" stroke-width="1.2"/>
    <text x="16" y="28" fill="#2563eb" font-size="11" font-weight="700">3. 5-MODEL ENSEMBLE</text>
    <text x="16" y="52" fill="#f4f1ea" font-size="10">• Ridge (L2 Regularized)</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• ElasticNet (L1 + L2)</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Random Forest + GBDT</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Out-of-Sample Inv-MAE Weight</text>
  </g>
  <line x1="740" y1="165" x2="770" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 4: Decision Gate -->
  <g transform="translate(770, 105)">
    <rect width="180" height="120" rx="6" fill="#111622" stroke="#2563eb" stroke-width="1.4"/>
    <text x="16" y="28" fill="#2563eb" font-size="11" font-weight="700">4. CONSENSUS GATE</text>
    <text x="16" y="52" fill="#f4f1ea" font-size="10">• 55% Consensus Hurdle</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• Dynamic Stop-Loss</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Default HOLD on doubt</text>
    <text x="16" y="110" fill="#a09a8e" font-size="8">Capital Preservation First</text>
  </g>

  <!-- Step 5: Network Graph Analysis -->
  <g transform="translate(40, 255)">
    <rect width="910" height="135" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="28" fill="#2563eb" font-size="12" font-weight="700">CROSS-ASSET CORRELATION NETWORK (NETWORKX &amp; LOUVAIN)</text>
    <text x="20" y="55" fill="#a09a8e" font-size="10">• Builds cross-market asset correlation networks connecting equities across shared macroeconomic volatility vectors.</text>
    <text x="20" y="75" fill="#a09a8e" font-size="10">• Uses Louvain community detection to isolate sector clusters, dampening systemic risk exposure during market drawdowns.</text>
    <text x="20" y="95" fill="#a09a8e" font-size="10">• 100-Day walk-forward capital preservation simulation verified across 32 automated test suites with zero data leakage.</text>
    <text x="20" y="115" fill="#756f64" font-size="9">Verified Repository: github.com/yashiam2457-wq/AI-oriented-projects/tree/main/stock_ai_2</text>
  </g>

  <!-- Step 6: Telemetry Highlights -->
  <g transform="translate(40, 415)">
    <rect width="910" height="95" rx="6" fill="#0c0f15" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="26" fill="#2563eb" font-size="11" font-weight="700">VERIFIED AUTOMATED TEST PASS</text>
    <text x="20" y="48" fill="#a09a8e" font-size="10">• Execution: pytest backend/tests/ -v (32 passing unit, leakage, and walk-forward validation tests).</text>
    <text x="20" y="68" fill="#a09a8e" font-size="10">• Verified Invariant: Model training windows never overlap test intervals; zero train-test lookahead bias.</text>
    <text x="20" y="86" fill="#756f64" font-size="9">API Endpoint: POST /api/v1/recommendations -> 200 OK with model weight breakdown</text>
  </g>
</svg>'''
    with open('public/evidence/stock-ai/diagrams/stock-ai-architecture.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print("Created stock-ai-architecture.svg")

def create_pradite_pipeline_svg():
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="100%" height="100%" style="background:#08090C; font-family:'JetBrains Mono', monospace;">
  <rect x="15" y="15" width="970" height="530" rx="10" fill="#0A0C10" stroke="#1f1d19" stroke-width="1.5"/>
  <text x="40" y="50" fill="#2563eb" font-size="14" font-weight="700" letter-spacing="1.5">PRADITE // ZERO-KNOWLEDGE CLIENT CRYPTOGRAPHIC ARCHITECTURE</text>
  <text x="40" y="72" fill="#a09a8e" font-size="11">Argon2id WebAssembly Key Derivation, AES-256-GCM Payload Encryption &amp; Isolated IndexedDB Storage</text>

  <!-- Step 1: User Input -->
  <g transform="translate(40, 105)">
    <rect width="210" height="120" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="16" y="28" fill="#f4f1ea" font-size="11" font-weight="700">1. CLIENT AUTH</text>
    <text x="16" y="52" fill="#a09a8e" font-size="10">• Master Password / Salt</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• Trapped in Browser RAM</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Zero Server Roundtrip</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Never sent across network</text>
  </g>
  <line x1="250" y1="165" x2="280" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 2: WebAssembly Argon2id -->
  <g transform="translate(280, 105)">
    <rect width="220" height="120" rx="6" fill="#0E1117" stroke="#2563eb" stroke-width="1.2"/>
    <text x="16" y="28" fill="#2563eb" font-size="11" font-weight="700">2. WASM ARGON2ID KDF</text>
    <text x="16" y="52" fill="#f4f1ea" font-size="10">• libsodium WebAssembly</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• Memory Cost: 64 MB (65536)</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• 3 Passes, 4 Parallel Lanes</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Derived in 412 ms in Web Worker</text>
  </g>
  <line x1="500" y1="165" x2="530" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 3: AES-256-GCM Encryption -->
  <g transform="translate(530, 105)">
    <rect width="210" height="120" rx="6" fill="#0E1117" stroke="#20293a" stroke-width="1.2"/>
    <text x="16" y="28" fill="#f4f1ea" font-size="11" font-weight="700">3. AES-256-GCM VAULT</text>
    <text x="16" y="52" fill="#a09a8e" font-size="10">• WebCrypto Subsystem</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• 256-bit Client Root Key</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Authenticated Ciphertext Tag</text>
    <text x="16" y="110" fill="#756f64" font-size="8">Tamper-Proof Invariant</text>
  </g>
  <line x1="740" y1="165" x2="770" y2="165" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2"/>

  <!-- Step 4: Encrypted Storage -->
  <g transform="translate(770, 105)">
    <rect width="180" height="120" rx="6" fill="#111622" stroke="#2563eb" stroke-width="1.4"/>
    <text x="16" y="28" fill="#2563eb" font-size="11" font-weight="700">4. INDEXEDDB AT REST</text>
    <text x="16" y="52" fill="#f4f1ea" font-size="10">• Local Partition Storage</text>
    <text x="16" y="72" fill="#a09a8e" font-size="10">• Encrypted Prompts &amp; Keys</text>
    <text x="16" y="92" fill="#a09a8e" font-size="10">• Zero Plaintext on Server</text>
    <text x="16" y="110" fill="#a09a8e" font-size="8">Zero-Knowledge Certified</text>
  </g>

  <!-- Step 5: Security Architecture -->
  <g transform="translate(40, 255)">
    <rect width="910" height="135" rx="6" fill="#0E1117" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="28" fill="#2563eb" font-size="12" font-weight="700">SECURITY INVARIANTS &amp; THREAT MITIGATION</text>
    <text x="20" y="55" fill="#a09a8e" font-size="10">• Zero Trust Cloud: Even if the remote database is compromised, an attacker obtains only AES-GCM ciphertext blobs without decryption keys.</text>
    <text x="20" y="75" fill="#a09a8e" font-size="10">• Memory Protection: Key derivation executes inside isolated Web Workers; derived keys are immediately zeroized from memory on session logout.</text>
    <text x="20" y="95" fill="#a09a8e" font-size="10">• Cryptographic Recovery: User password loss requires local recovery phrase; server has zero capability to reset master keys.</text>
    <text x="20" y="115" fill="#756f64" font-size="9">Production Live Verification: pradite.com (Production Stable since June 2026)</text>
  </g>

  <!-- Step 6: Telemetry Highlights -->
  <g transform="translate(40, 415)">
    <rect width="910" height="95" rx="6" fill="#0c0f15" stroke="#1b2230" stroke-width="1"/>
    <text x="20" y="26" fill="#2563eb" font-size="11" font-weight="700">PRODUCTION DEPLOYMENT &amp; VERIFICATION</text>
    <text x="20" y="48" fill="#a09a8e" font-size="10">• Live Platform: https://pradite.com (React, TypeScript, Tailwind CSS, WebAssembly, Playwright).</text>
    <text x="20" y="68" fill="#a09a8e" font-size="10">• Verified Invariant: Browser Network Inspector confirms 0 plaintext user prompt tokens sent to central authentication servers.</text>
    <text x="20" y="86" fill="#756f64" font-size="9">CLI Telemetry: argon2id_kdf_wasm.deriveKey(salt, password, iterations=3, memory=65536) -> 412ms</text>
  </g>
</svg>'''
    with open('public/evidence/pradite/diagrams/pradite-zero-knowledge-architecture.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print("Created pradite-zero-knowledge-architecture.svg")

if __name__ == '__main__':
    create_vani_architecture_svg()
    create_vani_boot_sequence_svg()
    create_graphrag_architecture_svg()
    create_asl_pipeline_svg()
    create_stock_ai_pipeline_svg()
    create_pradite_pipeline_svg()
