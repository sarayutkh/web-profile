export const translations = {
  th: {
    nav: {
      projects: "ผลงานเด่น",
      stack: "ทักษะ & AI",
      demo: "ทดลองเล่น",
      values: "หลักการทำงาน",
      contact: "ติดต่อ",
      getInTouch: "ติดต่อสอบถาม",
    },
    hero: {
      availability: "พร้อมรับงานประจำ & โปรเจกต์พิเศษระดับ High-Impact",
      aiTag: "AI-Augmented Velocity • Claude • Gemini • ChatGPT",
      headlinePrefix: "สถาปัตยกรรมระบบ ",
      headlineHighlight1: "Multi-Tenant SaaS",
      headlineMid: " & ระบบขายหน้าร้าน ",
      headlineHighlight2: "Hardware Web POS",
      bio: "สวัสดีครับ ผม ศรายุทธ (Sarayut K.) — วิศวกรซอฟต์แวร์ Full-Stack ผู้ผสานหลักการวิศวกรรมสถาปัตยกรรมระดับลึก เข้ากับกระบวนการ Pair-Programming ด้วย Frontier AI (Claude, Gemini, ChatGPT) พัฒนาระบบ Web POS ทำงานได้แม้ออฟไลน์ สั่งพิมพ์ตรงผ่าน Web Bluetooth และแพลตฟอร์ม SaaS รวมศูนย์หลายธุรกิจที่ช่วยประหยัดค่าธรรมเนียมให้ผู้ประกอบการ ด้วยความเร็วในการพัฒนาระดับ 10x",
      ctaProjects: "สำรวจผลงาน",
      ctaDemo: "ทดลองเครื่องจำลอง Hardware",
      copyEmail: "คัดลอกอีเมล",
      copied: "คัดลอกอีเมลแล้ว!",
      stats: {
        ai: { tag: "AI Workflow", title: "ความเร็ว 10x", desc: "Claude • Gemini • ChatGPT" },
        hardware: { tag: "Hardware Web", title: "Web Bluetooth", desc: "พิมพ์ความร้อน ESC/POS 58/80mm" },
        offline: { tag: "Offline-First", title: "Dexie.js Sync", desc: "บันทึกลงเครื่อง ข้อมูลไม่สูญหาย" },
        saas: { tag: "SaaS Architecture", title: "Multi-Tenant", desc: "รวมศูนย์ HQ Hub & BYOD POS" }
      }
    },
    projects: {
      badge: "ผลงานเชิงวิศวกรรม",
      heading: "ผลงานเด่นระดับ Production",
      subheading: "ระบบที่ถูกสร้างขึ้นจริงจากโจทย์ธุรกิจหน้างาน — จัดการระบบออฟไลน์ที่ซับซ้อน, ควบคุมฮาร์ดแวร์ระดับ Byte ผ่านเบราว์เซอร์ และแดชบอร์ดสรุปงบการเงินหลายแบรนด์",
      sourceCode: "ดูซอร์สโค้ด",
      tabs: {
        overview: "โจทย์ & ทางออกของระบบ",
        features: "ฟังก์ชันหลัก",
        architecture: "การตัดสินใจเชิงสถาปัตยกรรม"
      },
      challengeTitle: "โจทย์ทางวิศวกรรม (The Challenge)",
      solutionTitle: "การออกแบบและแก้ไข (The Solution)",
      architectureTitle: "การตัดสินใจเชิงสถาปัตยกรรมระบบ",
      techTitle: "เทคโนโลยี & โปรโตคอลหลัก:"
    },
    demo: {
      badge: "ห้องทดลองโปรโตคอล",
      heading: "เครื่องจำลอง Hardware & Fintech",
      subheading: "ทดลองใช้งานระบบจริงที่สร้างขึ้นสำหรับ Methio-POS และ BranchFlow-BMP ได้โดยตรงบนเบราว์เซอร์ของคุณ",
      tabPrinter: "พิมพ์ใบเสร็จผ่าน Web Bluetooth",
      tabPromptPay: "สร้าง PromptPay QR (0% MDR)",
      printer: {
        title: "ระบบควบคุมเครื่องพิมพ์ Web Bluetooth ESC/POS",
        serviceId: "Service UUID: 000018f0-0000-1000-8000-00805f9b34fb",
        statusReady: "พร้อมเชื่อมต่อ BT",
        paperWidth: "ความกว้างม้วนกระดาษ:",
        w58: "58 มม. (32 ตัวอักษร/บรรทัด)",
        w80: "80 มม. (48 ตัวอักษร/บรรทัด)",
        orderSelect: "เลือกเมนูทดสอบ:",
        drawerKick: "คำสั่งเตะลิ้นชักเก็บเงิน",
        drawerCmd: "ชุดคำสั่ง: 0x1B, 0x70, 0x00, 0x19, 0xFA",
        printingBtn: "กำลังส่งชุดคำสั่ง Byte Stream...",
        printBtn: "จำลองการสั่งพิมพ์ Web Bluetooth",
        byteHeader: "Byte Stream Buffer (ESC/POS Formatted)",
        previewLabel: "ตัวอย่างใบเสร็จความร้อน",
        rcpHeader: "คาเฟ่ เมทิโอ (METHIO CAFE)",
        rcpSub: "กาแฟพิเศษ & เบเกอรี่โฮมเมด",
        paidVia: "ชำระเงินแล้วผ่าน THAI PROMPTPAY",
        drawerSignal: "[ส่งสัญญาณเปิดลิ้นชักเรียบร้อย]",
        thankYou: "*** ขอบคุณที่ใช้บริการ • ยินดีต้อนรับอีกครั้ง ***"
      },
      promptpay: {
        title: "ระบบสร้าง Thai PromptPay EMVCo QR อัตโนมัติ",
        subtitle: "รับเงินตรงเข้าบัญชีสาขา ไม่ผ่านคนกลาง (0% MDR)",
        branchSelect: "เลือกสาขาธุรกิจ:",
        amountLabel: "ยอดชำระสุทธิ:",
        savingsTitle: "ประหยัดค่าธรรมเนียมได้ทันที",
        vsGateway: "เทียบกับเกตเวย์ 2.5%",
        savedOnTx: "ประหยัดได้ในบิลนี้",
        directDesc: "เงินลูกค้าโอนตรงเข้าบัญชีธนาคารสาขาทันที 100% เต็ม ไม่โดนหักหัวคิว",
        emvcoHeader: "EMVCo QR Tag 29 Payload (CRC-16 CCITT มาตรฐาน)",
        qrHeader: "THAI PROMPTPAY (พร้อมเพย์)",
        scanPrompt: "สแกนผ่านแอปธนาคารไทยได้ทุกธนาคาร"
      }
    },
    stack: {
      badge: "ทักษะและความเชี่ยวชาญ",
      heading: "สถาปัตยกรรมระบบ & เครื่องมือ AI",
      subheading: "จัดกลุ่มทักษะตามสถาปัตยกรรมการทำงานจริง, ความเร็วในการพัฒนาด้วย AI, และการใช้งานระดับ Production",
      coreMultiplier: "ตัวเร่งความเร็วหลัก",
      verifiedLabel: "ผ่านการทดสอบใช้งานจริง",
      dailyToolchain: "เครื่องมือพัฒนาประจำวัน",
      multiplierBadge: "พลังความเร็ว 10x",
      battleTested: "ใช้งานได้จริง"
    },
    values: {
      badge: "แนวคิดการทำงาน",
      heading: "วิธีคิดเชิงวิศวกรรมซอฟต์แวร์",
      subheading: "การสร้างซอฟต์แวร์ไม่ใช่แค่การเขียน Syntax แต่คือการเข้าใจหน้างานจริง นำ AI มาทุ่นแรง และสร้างมูลค่าให้ธุรกิจจับต้องได้"
    },
    contact: {
      badge: "มาร่วมสร้างสรรค์สิ่งใหม่ด้วยกัน",
      heading: "มีโจทย์วิศวกรรมที่ท้าทาย หรือกำลังมองหาทีมงานคุณภาพ?",
      description: "ไม่ว่าคุณจะกำลังมองหา Full-Stack Engineer เพื่อสร้างระบบ SaaS ที่รองรับผู้ใช้จำนวนมาก, การเชื่อมต่อฮาร์ดแวร์ผ่านเว็บ, หรือการออกแบบระบบที่ทำงานแบบ Offline-First — ยินดีพูดคุยและร่วมงานครับ",
      btnEmail: "ส่งอีเมลหาผมโดยตรง",
      btnCopy: "คัดลอกที่อยู่อีเมล",
      copied: "คัดลอกอีเมลแล้ว: ",
      location: "กรุงเทพฯ, ประเทศไทย (พร้อมรับงาน Remote & Hybrid)",
      availability: "พร้อมรับงานประจำ & สัญญาจ้างเฉพาะทาง"
    },
    footer: {
      role: "Full-Stack & Systems Engineer",
      craftedWith: "พัฒนาด้วย React, TypeScript, Tailwind CSS & Vite"
    }
  },
  en: {
    nav: {
      projects: "Projects",
      stack: "Tech & AI",
      demo: "Interactive Demo",
      values: "Values",
      contact: "Contact",
      getInTouch: "Get in Touch",
    },
    hero: {
      availability: "Available for High-Impact Roles & Specialized Projects",
      aiTag: "AI-Augmented Velocity • Claude • Gemini • ChatGPT",
      headlinePrefix: "Architecting ",
      headlineHighlight1: "Multi-Tenant SaaS",
      headlineMid: " & Real-world ",
      headlineHighlight2: "Hardware Web POS",
      bio: "Hi, I'm Sarayut K. — an AI-augmented Full-Stack Software Engineer. I combine deep system architecture fundamentals with modern Frontier LLM workflows (Claude, Gemini, ChatGPT) to build resilient offline-first Web POS systems interfacing directly with ESC/POS printers via Web Bluetooth, and scalable multi-brand SaaS hubs at 10x velocity.",
      ctaProjects: "Explore Case Studies",
      ctaDemo: "Interactive Hardware Demo",
      copyEmail: "Copy Email",
      copied: "Copied to clipboard!",
      stats: {
        ai: { tag: "AI Workflow", title: "10x Velocity", desc: "Claude • Gemini • ChatGPT" },
        hardware: { tag: "Hardware Web", title: "Web Bluetooth", desc: "ESC/POS 58/80mm thermal prints" },
        offline: { tag: "Offline-First", title: "Dexie.js Sync", desc: "Zero-loss resilient local caching" },
        saas: { tag: "SaaS Architecture", title: "Multi-Tenant", desc: "Unified HQ Hub & BYOD POS" }
      }
    },
    projects: {
      badge: "Flagship Engineering Work",
      heading: "Featured Case Studies",
      subheading: "Real-world systems engineered from the ground up — handling complex offline sync, hardware byte communications, and multi-tenant financial reporting.",
      sourceCode: "Source Code",
      tabs: {
        overview: "Problem & Solution",
        features: "Key Capabilities",
        architecture: "System Architecture"
      },
      challengeTitle: "The Engineering Challenge",
      solutionTitle: "The Implemented Solution",
      architectureTitle: "Architectural Design Decisions",
      techTitle: "Core Technologies & Protocols:"
    },
    demo: {
      badge: "Interactive Protocol Sandbox",
      heading: "Hardware & Fintech Simulators",
      subheading: "Test real-world web implementations engineered for Methio-POS and BranchFlow-BMP directly in your browser.",
      tabPrinter: "ESC/POS Bluetooth Receipt",
      tabPromptPay: "0% MDR PromptPay EMVCo",
      printer: {
        title: "Web Bluetooth ESC/POS Controller",
        serviceId: "Service UUID: 000018f0-0000-1000-8000-00805f9b34fb",
        statusReady: "BT Ready",
        paperWidth: "Paper Roll Width:",
        w58: "58mm (32 Chars/Line)",
        w80: "80mm (48 Chars/Line)",
        orderSelect: "Test Menu Order:",
        drawerKick: "Hardware Drawer Kick",
        drawerCmd: "Command: 0x1B, 0x70, 0x00, 0x19, 0xFA",
        printingBtn: "Streaming Byte Commands...",
        printBtn: "Simulate Web Bluetooth Print",
        byteHeader: "Byte Stream Buffer (ESC/POS Formatted)",
        previewLabel: "Thermal Print Preview",
        rcpHeader: "METHIO CAFE",
        rcpSub: "Specialty Coffee & Bakery",
        paidVia: "PAID VIA THAI PROMPTPAY",
        drawerSignal: "[DRAWER OPEN SIGNAL EMITTED]",
        thankYou: "*** THANK YOU • PLEASE COME AGAIN ***"
      },
      promptpay: {
        title: "EMVCo Thai PromptPay QR Generator",
        subtitle: "Decentralized Direct Settlement (0% MDR)",
        branchSelect: "Select Operating Branch:",
        amountLabel: "Transaction Net Amount:",
        savingsTitle: "Direct Settlement Savings",
        vsGateway: "vs 2.5% Gateway",
        savedOnTx: "saved on this single transaction",
        directDesc: "100% of customer funds transfer directly to the branch bank account in real-time.",
        emvcoHeader: "EMVCo QR Tag 29 Payload (CRC-16 CCITT)",
        qrHeader: "THAI PROMPTPAY",
        scanPrompt: "Scan via any Thai Mobile Banking App"
      }
    },
    stack: {
      badge: "Technical Competencies",
      heading: "Categorized Stack & AI Tooling",
      subheading: "Skills are organized by functional architecture, AI pair-programming velocity, and real-world deployment experience.",
      coreMultiplier: "Core Multiplier",
      verifiedLabel: "Verified in Production & Testing",
      dailyToolchain: "Daily Production Toolchain",
      multiplierBadge: "10x Multiplier",
      battleTested: "Battle-tested"
    },
    values: {
      badge: "Work Philosophy",
      heading: "How I Think About Engineering",
      subheading: "Building software is not just about writing clean syntax — it's about deeply understanding frontline operations, leveraging AI multipliers, and creating tangible business value."
    },
    contact: {
      badge: "Let's Build Something Meaningful",
      heading: "Have a challenging engineering problem or high-impact role?",
      description: "Whether you're looking for a Full-Stack Software Engineer to build resilient SaaS platforms, integrate native hardware with modern web browsers, or design scalable multi-tenant systems — I'd love to connect.",
      btnEmail: "Send Email Directly",
      btnCopy: "Copy Email Address",
      copied: "Copied: ",
      location: "Bangkok, Thailand (Open to Remote & Hybrid)",
      availability: "Open for Full-time & Specialized Contracts"
    },
    footer: {
      role: "Full-Stack & Systems Engineer",
      craftedWith: "Crafted with React, TypeScript, Tailwind CSS & Vite"
    }
  }
};
