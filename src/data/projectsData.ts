import { ProjectCaseStudy } from '../types/portfolio';

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "branchflow-bmp",
    title: "BranchFlow-BMP",
    subtitle: {
      th: "แพลตฟอร์มบริหารจัดการธุรกิจหลายสาขาและหลายประเภท (Multi-Tenant SaaS)",
      en: "Multi-Tenant Business Management Platform (SaaS)"
    },
    badge: {
      th: "ระบบ Enterprise Multi-Tenant SaaS",
      en: "Enterprise Multi-Tenant SaaS"
    },
    category: "SaaS Platform",
    period: "2024 - 2025",
    role: {
      th: "Full-Stack Architect & Lead Developer",
      en: "Full-Stack Architect & Lead Developer"
    },
    summary: {
      th: "ระบบรวมศูนย์ Central HQ Hub และ Web POS แบบปรับเปลี่ยนตามธุรกิจ (BYOD) ออกแบบมาเพื่อกลุ่มธุรกิจ SME ที่มีหลายแบรนด์และหลายสาขา ครอบคลุมร้านอาหาร ซาลอน คาเฟ่ และโรงแรมบูทีค",
      en: "A unified Central HQ Hub and adaptive BYOD Web POS platform engineered for multi-concept and multi-branch SME retail groups across F&B, Salons, Cafes, and Boutique Hotels."
    },
    problem: {
      th: "กลุ่มธุรกิจที่มีหลายแบรนด์ (เช่น ร้านอาหาร, ร้านทำผม, คาเฟ่, โรงแรม) มักเจอปัญหาข้อมูลกระจัดกระจาย ใช้เครื่อง POS แยกกัน สรุปงบกำไรขาดทุน (P&L) รายวันได้ช้า และเสียค่าธรรมเนียมรูดบัตร (MDR) ให้ Payment Gateway สูงถึง 2-3% ทุกยอดขาย",
      en: "Growing retail groups operating multiple branch types (such as wine bars, hair studios, specialty cafes, and boutique hotels) suffer from fragmented legacy POS hardware, scattered P&L reporting, and 2-3% credit card MDR fee leakage on every transaction."
    },
    solution: {
      th: "ออกแบบสถาปัตยกรรม Multi-Tenant SaaS พร้อม Central HQ Hub รวมข้อมูลงบการเงินแบบเรียลไทม์ และระบบ BYOD Web POS ที่สลับโหมดตามธุรกิจอัตโนมัติ พร้อมระบบชำระเงินตรง PromptPay EMVCo QR ช่วยประหยัดค่ารูดบัตร 0% MDR เงินเข้าบัญชีสาขาโดยตรง",
      en: "Designed an end-to-end multi-tenant platform featuring a Central HQ Hub with cross-brand financial aggregation, an adaptive BYOD Web POS transforming UI according to business vertical, and a direct EMVCo PromptPay QR payment engine completely eliminating merchant gateway fees."
    },
    architectureHighlights: {
      th: [
        "สถาปัตยกรรมฐานข้อมูล Multi-Tenant: แยกสิทธิ์และข้อมูลชัดเจนระดับ Tenant, Multi-Business, Branch Quota และระบบสิทธิ์ RBAC (Super Admin, Owner, Manager, Staff)",
        "ระบบ BYOD POS แบบปรับเปลี่ยนตามธุรกิจ: เปลี่ยนการทำงานอัตโนมัติตามธุรกิจ เช่น F&B (ผังโต๊ะอาหาร), Salon (คิวช่างและคิดค่าคอมมิชชั่นสะสม), Cafe (ตัวเลือกความหวาน/นมแบบรวดเร็ว), Hotel (ผังห้องพักและเช็คอิน)",
        "ระบบชำระเงินตรง 0% MDR: สร้าง Thai PromptPay EMVCo QR Code อัตโนมัติระบุยอดเงินตรงเข้าบัญชีสาขา ไม่ผ่านตัวกลาง",
        "ระบบรวมศูนย์บัญชี HQ: คำนวณ P&L รายได้ กำไร และกระแสเงินสดรวมทุกแบรนด์ พร้อมเครื่องคำนวณแพ็กเกจค่าบริการรายปีแบบจำลอง"
      ],
      en: [
        "Multi-Tenant Relational Data Architecture: Strict isolation across Tenants, Businesses, Branches, and Roles (Super Admin, Owner, Manager, Staff)",
        "Dynamic BYOD POS Engine: Dynamically reshapes operational workflows for Restaurant (Table management), Salon (Stylist assignments & Commission tracking), Cafe (Quick modifier flows), and Hotel (Room matrix & check-ins)",
        "0% MDR Direct QR Engine: Real-time generation of branch-specific EMVCo Thai PromptPay QR codes bypassing payment gateway intermediaries",
        "Central HQ Financial Aggregation: Real-time P&L calculations, multi-brand sales breakdown, and quota-based subscription billing simulator"
      ]
    },
    metrics: [
      { 
        label: { th: "ประหยัดค่าธรรมเนียม", en: "MDR Fee Saved" }, 
        value: "0%", 
        detail: { th: "รับเงินตรงผ่านพร้อมเพย์ ไม่เสีย 2-3%", en: "Direct PromptPay bypasses 2-3% card processing fees" } 
      },
      { 
        label: { th: "รูปแบบธุรกิจในระบบเดียว", en: "Business Concepts" }, 
        value: "4 in 1", 
        detail: { th: "ร้านอาหาร, ซาลอน, คาเฟ่, โรงแรม", en: "Restaurant, Salon, Cafe, Hotel in single engine" } 
      },
      { 
        label: { th: "ต้นทุนฮาร์ดแวร์", en: "Hardware Cost" }, 
        value: "BYOD", 
        detail: { th: "ใช้บน iPad, Android, หรือจอเดิมได้เลย", en: "Runs seamlessly on any iPad, Android, or existing POS screen" } 
      },
      { 
        label: { th: "ความยืดหยุ่นของข้อมูล", en: "Data Scalability" }, 
        value: "Multi-Tenant", 
        detail: { th: "Prisma ORM กับ PostgreSQL & SQLite", en: "Prisma ORM with PostgreSQL & SQLite zero-setup" } 
      }
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma ORM", "PostgreSQL", "SQLite", "Multi-Tenant SaaS", "Fintech QR"],
    logoUrl: "/branchflow-logo.svg",
    githubUrl: "https://github.com/sarayutkh/BranchFlow-BMP",
    features: [
      {
        title: { th: "Central HQ Hub แดชบอร์ดรวมศูนย์", en: "Unified Central HQ Hub" },
        description: { 
          th: "แดชบอร์ดแสดงผลรวม P&L, สัดส่วนรายได้แยกตามแบรนด์, อันดับยอดขายรายสาขา และระบบจำลองคิดค่าบริการตามโควตาสาขา",
          en: "Live executive dashboard tracking company-wide P&L, real-time revenue splits by brand, branch performance rankings, and automated subscription tier calculation." 
        },
        iconName: "LayoutDashboard"
      },
      {
        title: { th: "BYOD Web POS ปรับตามธุรกิจ", en: "Adaptive BYOD Web POS" },
        description: { 
          th: "ไม่ต้องซื้อเครื่องใหม่ รองรับ iPad และจอสัมผัส สลับหน้าจอระหว่างผังโต๊ะ (อาหาร), คิวช่าง (ซาลอน), เมนูด่วน (คาเฟ่) และห้องพัก (โรงแรม)",
          en: "Zero new hardware investment. Responsive UI seamlessly switches between table maps (F&B), commission & stylist queues (Salon), fast drink modifiers (Cafe), and room booking (Hotel)." 
        },
        iconName: "Tablet"
      },
      {
        title: { th: "ระบบคำนวณค่าคอมมิชชั่นช่าง", en: "Staff Commission Engine" },
        description: { 
          th: "กำหนดช่างผู้ให้บริการรายไอเทม คำนวณส่วนแบ่งค่าคอมมิชชั่นอัตโนมัติ และอัปเดตยอดสะสมทันทีหลังปิดบิล",
          en: "Automated service attribution and commission split calculations for salon stylists and service technicians per order line item." 
        },
        iconName: "Percent"
      },
      {
        title: { th: "ระบบจ่ายเงินตรง 0% MDR", en: "Direct PromptPay QR (0% MDR)" },
        description: { 
          th: "สร้าง PromptPay EMVCo QR Code อัตโนมัติ เงินเข้าบัญชีสาขาโดยตรง ไม่ถูกหักค่าธรรมเนียมบัตรเครดิต 2-3%",
          en: "Dynamic and static EMVCo QR codes directing funds directly to the branch bank account without intermediary credit card transaction cuts." 
        },
        iconName: "QrCode"
      }
    ]
  },
  {
    id: "methio-pos",
    title: "Methio POS",
    subtitle: {
      th: "ระบบ Web POS บนคลาวด์ พร้อม PWA ออฟไลน์ และเชื่อมต่อฮาร์ดแวร์จริง",
      en: "Cloud-Based Web POS & Resilient Offline PWA"
    },
    badge: {
      th: "ฮาร์ดแวร์ & Offline-First POS",
      en: "Hardware & Offline-First POS"
    },
    category: "Web POS & PWA",
    period: "2024",
    role: {
      th: "Full-Stack & Hardware Systems Engineer",
      en: "Full-Stack & Hardware Systems Engineer"
    },
    summary: {
      th: "ระบบจัดการหน้าร้านผ่านเว็บเบราว์เซอร์สำหรับร้านกาแฟและเบเกอรี่ ออกแบบให้ทำงานได้แม้ออฟไลน์ สั่งพิมพ์ใบเสร็จความร้อนผ่าน Web Bluetooth (ESC/POS) และเก็บรูปภาพบน Cloudflare R2",
      en: "Production-ready Web POS and PWA built for high-throughput cafes and bakeries, featuring Web Bluetooth ESC/POS thermal printing, offline-first IndexedDB resilience, and Cloudflare R2 object storage."
    },
    problem: {
      th: "หน้าร้านช่วงชั่วโมงเร่งด่วนมักเจอปัญหาสัญญาณเน็ตหลุดจนคิดเงินไม่ได้ และเว็บแอปพลิเคชันทั่วไปมักไม่สามารถสั่งงานเครื่องพิมพ์ความร้อน ลิ้นชักเก็บเงิน หรือเครื่องสแกนบาร์โค้ดได้โดยตรงหากไม่มีไดรเวอร์เฉพาะ",
      en: "Frontline retail cashier operations frequently face catastrophic network drops during peak rush hours. Furthermore, traditional web apps struggle to interface natively with receipt printers, cash drawers, and barcode scanners without expensive proprietary hardware."
    },
    solution: {
      th: "พัฒนาระบบแบบ Offline-First ด้วย IndexedDB (Dexie.js) บันทึกบิลลงเครื่องและ Auto Bulk-Sync เมื่อเน็ตกลับมา พร้อมส่งคำสั่งตรงถึงเครื่องพิมพ์ความร้อน 58/80mm ผ่าน Web Bluetooth API (ESC/POS) และคำสั่งเตะลิ้นชักเก็บเงิน",
      en: "Engineered an Offline-First Web POS utilizing IndexedDB with automatic bulk synchronization upon reconnection. Directly bridged modern Web APIs with thermal receipt printers via Web Bluetooth API (ESC/POS) and global keyboard scanner listeners."
    },
    architectureHighlights: {
      th: [
        "สถาปัตยกรรม Offline-First: แคชข้อมูลลง IndexedDB ผ่าน Dexie.js คิดเงินและพิมพ์ใบเสร็จได้แม้ออฟไลน์ พร้อม Auto Bulk-Sync ขึ้นเซิร์ฟเวอร์อัตโนมัติเมื่อสัญญาณเน็ตกลับมา",
        "เชื่อมต่อเครื่องพิมพ์ผ่าน Web Bluetooth API: ส่งคำสั่งตรงระดับ Byte Command ถึงเครื่องพิมพ์ความร้อน ESC/POS (58mm และ 80mm) โดยไม่ต้องลงไดรเวอร์หรือ Print Server ในเครื่อง",
        "คำสั่งฮาร์ดแวร์ลิ้นชักเก็บเงิน & บาร์โค้ด: สั่งเตะลิ้นชักเก็บเงินด้วย Byte Command (0x1B, 0x70) และดักจับ Barcode Scanner อัตโนมัติผ่าน Global Keyboard Listener",
        "จัดเก็บภาพบน Cloudflare R2: สถาปัตยกรรมจัดเก็บรูปภาพเมนูสินค้าผ่าน S3-Compatible API โดยไม่มีค่าใช้จ่าย Egress Fee พร้อมระบบ Local Resilient Fallback",
        "Dynamic PromptPay QR: คำนวณและสร้าง QR Code มาตรฐาน EMVCo พร้อม CRC-16 Checksum ตามยอดสุทธิของแต่ละบิล"
      ],
      en: [
        "Offline-First Architecture: Client caching with Dexie.js (IndexedDB) and seamless auto background bulk-sync (`/api/v1/orders/bulk-sync`) when network reconnects",
        "Web Bluetooth ESC/POS Interfacing: Direct browser communication with 58mm & 80mm thermal receipt printers without native drivers or local print servers",
        "Hardware Cash Drawer & Barcode Hook: Hardware drawer-kick byte sequences (`0x1B, 0x70`) and millisecond-accurate global barcode keyboard listeners",
        "Cloudflare R2 Image Pipeline: S3-compatible cloud asset storage with zero egress fees and automated local filesystem resilience fallback",
        "Dynamic PromptPay QR: Automated EMVCo standard payload generation with CRC-16 checksum matching net order amount"
      ]
    },
    metrics: [
      { 
        label: { th: "ความทนทานต่อเน็ตหลุด", en: "Offline Resilience" }, 
        value: "100%", 
        detail: { th: "คิดเงินและพิมพ์ใบเสร็จได้แม้ไม่มีเน็ต", en: "Sell and print receipts without active internet connection" } 
      },
      { 
        label: { th: "ความเร็วในการพิมพ์", en: "Print Latency" }, 
        value: "< 250ms", 
        detail: { th: "ส่งคำสั่งตรงผ่าน Web Bluetooth", en: "Direct Web Bluetooth ESC/POS command stream" } 
      },
      { 
        label: { th: "ต้นทุนพื้นที่จัดเก็บภาพ", en: "Storage Cost" }, 
        value: "$0 Egress", 
        detail: { th: "สถาปัตยกรรม Cloudflare R2 S3", en: "Cloudflare R2 S3-compatible asset pipeline" } 
      },
      { 
        label: { th: "การรองรับฮาร์ดแวร์", en: "Hardware Support" }, 
        value: "58 / 80mm", 
        detail: { th: "เครื่องพิมพ์ Bluetooth, ลิ้นชัก, บาร์โค้ด", en: "Bluetooth thermal printers, cash drawer kick, barcode" } 
      }
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Dexie.js (IndexedDB)", "Web Bluetooth API", "ESC/POS", "Cloudflare R2", "Docker", "PostgreSQL"],
    logoUrl: "/methio-logo.png",
    githubUrl: "https://github.com/sarayutkh/Methio-POS",
    features: [
      {
        title: { th: "Offline-First & Auto-Sync", en: "Offline-First Engine & Auto-Sync" },
        description: { 
          th: "แคชข้อมูลด้วย IndexedDB พนักงานขายต่อได้ทันทีแม้ไม่มีเน็ต เมื่อเน็ตกลับมาระบบจะซิงก์บิลค้างขึ้นคลาวด์อัตโนมัติ",
          en: "IndexedDB caching allows cashiers to continue processing orders and printing slips with zero network. Automatically queues and synchronizes pending bills when online." 
        },
        iconName: "WifiOff"
      },
      {
        title: { th: "สั่งพิมพ์ผ่าน Web Bluetooth", en: "Web Bluetooth ESC/POS Printing" },
        description: { 
          th: "เชื่อมต่อเครื่องพิมพ์ใบเสร็จและลิ้นชักเก็บเงินโดยตรงผ่าน Web Bluetooth API ด้วยคำสั่งดิบระดับ Byte โดยไม่ต้องผ่านแอปตัวกลาง",
          en: "Connects directly to thermal receipt printers (58mm/80mm) and hardware cash drawers using pure browser Web Bluetooth API byte commands." 
        },
        iconName: "Printer"
      },
      {
        title: { th: "จัดเก็บภาพบน Cloudflare R2", en: "Cloudflare R2 Image Pipeline" },
        description: { 
          th: "ระบบจัดเก็บและเสิร์ฟรูปภาพเมนูอาหารความเร็วสูงผ่าน S3 API ไร้ค่า egress fee พร้อมระบบสำรองในเครื่องสำหรับทดสอบ",
          en: "High-performance S3-compatible image upload and caching architecture with automatic local storage fallback for staging environments." 
        },
        iconName: "Cloud"
      },
      {
        title: { th: "หน้า POS แบบ Split-View 70/30", en: "Split-View 70/30 POS Terminal" },
        description: { 
          th: "ออกแบบจอแนวนอนเพื่อความเร็ว มีปุ่มลัดคีย์บอร์ด (F2, Space, Esc), เมนูปรับแต่งความหวาน/ท็อปปิ้ง และสลับกะพนักงานด้วย PIN 6 หลัก",
          en: "Optimized landscape layout featuring hotkey shortcuts (F2, Space, Esc), modifier popups (sweetness, milk choices, toppings), and quick staff PIN switching." 
        },
        iconName: "Monitor"
      }
    ]
  }
];
