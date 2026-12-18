import { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    title: {
      th: "AI-Augmented Engineering & Tooling (ตัวเร่งความเร็วหลัก)",
      en: "AI-Augmented Engineering & Tooling (Core Multiplier)"
    },
    description: {
      th: "การควบคุมและประสานพลัง Frontier LLMs เพื่อเร่งความเร็วการพัฒนา สถาปัตยกรรมระบบ และการตรวจสอบความถูกต้อง",
      en: "Orchestrating modern Frontier LLMs to supercharge development velocity, architecture prototyping, and code verification."
    },
    icon: "Sparkles",
    skills: [
      { 
        name: "Claude (Anthropic)", 
        highlight: true, 
        note: { th: "คิดสถาปัตยกรรม, Refactor & ตรรกะเชิงลึก", en: "Architecture, refactoring & deep reasoning" } 
      },
      { 
        name: "Gemini (Google)", 
        highlight: true, 
        note: { th: "วิเคราะห์สเปกยาว & ทำความเข้าใจทั้งโปรเจกต์", en: "Large-context specs & full-repo analysis" } 
      },
      { 
        name: "ChatGPT (OpenAI)", 
        highlight: true, 
        note: { th: "ขึ้นโครงสร้างรวดเร็ว & แก้ปัญหาอัลกอริทึม", en: "Rapid prototyping & algorithmic logic" } 
      },
      { 
        name: "Prompt & Context Engineering", 
        highlight: true, 
        note: { th: "การสั่งงานเชิงเทคนิคระดับความแม่นยำสูง", en: "High-precision technical prompting" } 
      },
      { 
        name: "Human-in-the-Loop Verification", 
        highlight: true, 
        note: { th: "ตรวจสอบความปลอดภัยและเคสผิดพลาดเสมอ", en: "Rigorous code review & edge-case testing" } 
      },
      { 
        name: "10x Developer Velocity", 
        highlight: false, 
        note: { th: "เปลี่ยนไอเดียสู่ระบบจริงในเวลาสั้น", en: "From idea to production in record time" } 
      }
    ]
  },
  {
    title: {
      th: "Web Hardware & Fintech Protocols (จุดเด่นเฉพาะทาง)",
      en: "Web Hardware & Fintech Protocols"
    },
    description: {
      th: "ปลดล็อกความสามารถเบราว์เซอร์เพื่อเชื่อมต่ออุปกรณ์ POS จริง และสร้าง QR Code ตามมาตรฐานธนาคาร",
      en: "Unlocking browser capabilities to control physical point-of-sale peripherals and generate banking standard QR codes."
    },
    icon: "Cpu",
    skills: [
      { 
        name: "Web Bluetooth API", 
        highlight: true, 
        note: { th: "เชื่อมต่ออุปกรณ์ไร้สายตรงผ่านเบราว์เซอร์", en: "Direct wireless device pairing" } 
      },
      { 
        name: "ESC/POS Thermal Printing", 
        highlight: true, 
        note: { th: "สร้าง Byte Stream สำหรับเครื่องพิมพ์ 58/80mm", en: "Raw byte stream generation (58/80mm)" } 
      },
      { 
        name: "EMVCo PromptPay QR", 
        highlight: true, 
        note: { th: "สร้าง QR Code พร้อมเพย์และคำนวณ CRC-16", en: "Dynamic Thai QR with CRC-16" } 
      },
      { 
        name: "Cash Drawer Kick Protocol", 
        highlight: true, 
        note: { th: "คำสั่งเปิดลิ้นชัก (0x1B, 0x70)", en: "Hexadecimal byte commands (0x1B, 0x70)" } 
      },
      { 
        name: "Barcode Scanner Listeners", 
        highlight: true, 
        note: { th: "ดักจับความเร็วจังหวะพิมพ์ของเครื่องสแกน", en: "Rapid keystroke timing detection" } 
      },
      { 
        name: "Zero-MDR Direct Payment", 
        highlight: false, 
        note: { th: "รับเงินตรงเข้าบัญชีสาขา ประหยัดค่าธรรมเนียม", en: "Direct-to-merchant settlements" } 
      }
    ]
  },
  {
    title: {
      th: "Frontend & Client Architecture",
      en: "Frontend & Client Architecture"
    },
    description: {
      th: "พัฒนา User Interface ความเร็วสูง รองรับออฟไลน์ และตอบสนองระดับ Sub-second",
      en: "Building responsive, sub-second latency user interfaces and offline-capable single page applications."
    },
    icon: "Layout",
    skills: [
      { name: "TypeScript", highlight: true, note: { th: "Strict Typing & Interfaces ครบถ้วน", en: "Strict typing & interfaces" } },
      { name: "React 18 / 19", highlight: true, note: { th: "Modern Hooks & Context API", en: "Modern Hooks & Context" } },
      { name: "Next.js (App Router)", highlight: true, note: { th: "SSR, SSG และ Server Actions", en: "SSR, SSG & Server Actions" } },
      { name: "Tailwind CSS", highlight: true, note: { th: "ดีไซน์ระบบทันสมัยและ Fully Responsive", en: "Design systems & responsive UX" } },
      { name: "PWA (Progressive Web Apps)", highlight: true, note: { th: "ติดตั้งเป็นแอปและ Service Worker", en: "App manifest & Service Workers" } },
      { name: "Dexie.js / IndexedDB", highlight: true, note: { th: "ฐานข้อมูลฝั่ง Client ใช้งานออฟไลน์", en: "Client-side offline storage" } },
      { name: "Vite", highlight: false, note: { th: "คอมไพล์และบันเดิลรวดเร็วระดับวินาที", en: "High-speed bundling" } },
      { name: "State Management", highlight: false, note: { th: "Zustand และ Context API", en: "Zustand & Context API" } }
    ]
  },
  {
    title: {
      th: "Backend & System Architecture",
      en: "Backend & System Architecture"
    },
    description: {
      th: "ออกแบบฐานข้อมูล Relational ที่ปลอดภัย, Multi-Tenant Schema และ RESTful APIs ที่ทนทาน",
      en: "Designing resilient relational schemas, multi-tenant databases, and clean RESTful APIs."
    },
    icon: "Server",
    skills: [
      { name: "Node.js & Express", highlight: true, note: { th: "REST APIs ความเร็วสูง", en: "High-throughput REST APIs" } },
      { name: "Prisma ORM", highlight: true, note: { th: "Data Layer แบบ Type-Safe", en: "Type-safe database layer" } },
      { name: "PostgreSQL", highlight: true, note: { th: "การออกแบบความสัมพันธ์และ Indexing", en: "Relational modeling & indexing" } },
      { name: "Multi-Tenant Architecture", highlight: true, note: { th: "แยกข้อมูลลูกค้าและจำกัดโควตาสาขา", en: "Tenant isolation & branch quota" } },
      { name: "SQLite", highlight: false, note: { th: "รันระบบทดสอบได้ทันทีแบบ Zero-setup", en: "Local zero-setup development" } },
      { name: "Authentication & RBAC", highlight: false, note: { th: "JWT, PIN ล็อกกะ และสิทธิ์ผู้ใช้", en: "JWT, PIN locks, multi-role auth" } },
      { name: "RESTful API Design", highlight: false, note: { th: "ออกแบบ Endpoint ตามมาตรฐาน", en: "Versioned micro-endpoints" } }
    ]
  },
  {
    title: {
      th: "Cloud, DevOps & Storage",
      en: "Cloud, DevOps & Storage"
    },
    description: {
      th: "การปรับใช้ระบบบนสภาพแวดล้อมจริง คอนเทนเนอร์ และพื้นที่จัดเก็บบนคลาวด์ที่ประหยัดต้นทุน",
      en: "Deploying production workloads with containerization and cost-optimized object storage pipelines."
    },
    icon: "Cloud",
    skills: [
      { name: "Docker & Docker Compose", highlight: true, note: { th: "จำลองสภาพแวดล้อมพร้อมรันทันที", en: "Containerized environments" } },
      { name: "Cloudflare R2 (S3 API)", highlight: true, note: { th: "เก็บรูปภาพโดยไม่มีค่า Egress Fee", en: "Zero egress fee asset storage" } },
      { name: "DigitalOcean Deployment", highlight: true, note: { th: "Droplets, Managed Database & Domains", en: "Droplets, Managed DB & Domains" } },
      { name: "Nginx Reverse Proxy", highlight: false, note: { th: "Reverse Proxy และ SSL Termination", en: "Load balancing & SSL termination" } },
      { name: "Git / GitHub Workflows", highlight: false, note: { th: "ควบคุมเวอร์ชันและ CI/CD", en: "Version control & CI/CD" } },
      { name: "Linux / macOS Shell", highlight: false, note: { th: "จัดการเซิร์ฟเวอร์และคำสั่งอัตโนมัติ", en: "Automation & server administration" } }
    ]
  }
];
