# ⚡ Sarayut K. — Software Engineer Profile & Portfolio

Modern, high-performance developer portfolio and systems engineering showcase built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**.

Showcasing real-world enterprise architectures, offline-first resilience, and hardware-level web integration.

---

## 🌟 Featured Engineering Case Studies

1. **🏢 BranchFlow-BMP (Multi-Tenant Business Management Platform):**
   - Multi-Tenant Relational Schema (PostgreSQL / SQLite via Prisma ORM)
   - Adaptive BYOD Web POS (Restaurant table maps, Salon stylist queues & commission engine, Cafe modifiers, Hotel rooms)
   - Unified Central HQ Hub with real-time P&L and cross-brand analytics
   - 0% MDR Direct PromptPay EMVCo QR settlement engine

2. **☕ Methio POS (Cloud-based Web POS & PWA):**
   - Offline-First Architecture (Dexie.js / IndexedDB with automatic background bulk-sync)
   - Native Web Bluetooth ESC/POS thermal printing (58mm & 80mm)
   - Hardware Cash Drawer Kick byte triggers (`0x1B, 0x70`) & Barcode scanner listeners
   - Cloudflare R2 S3-compatible image pipeline with local resilience fallback

---

## 🕹️ Interactive Simulators Included

- **Web Bluetooth ESC/POS Thermal Receipt Simulator:** Test simulated byte streams, choose paper roll width (58mm / 80mm), toggle cash drawer kick signals, and view rendered physical receipts.
- **Dynamic PromptPay EMVCo QR Generator:** Calculate 0% MDR direct settlement savings across multiple branch concepts with real-time EMVCo payload generation.

---

## 🛠️ Tech Stack & Structure

- **Framework:** React 18 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Dark Mode Aesthetic)
- **Icons & Effects:** Lucide React + Canvas Confetti

```
web-profile/
├── index.html
├── public/
│   ├── branchflow-logo.svg
│   └── methio-logo.png
├── src/
│   ├── types/
│   │   └── portfolio.ts
│   ├── data/
│   │   ├── profileData.ts
│   │   ├── projectsData.ts
│   │   └── skillsData.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── InteractiveDemo.tsx
│   │   │   ├── TechStack.tsx
│   │   │   ├── Philosophy.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       └── Icons.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
└── vite.config.ts
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view your profile in real-time.

### 3. Build for Production
```bash
npm run build
```
The optimized static build will be placed in `dist/`, ready for deployment on **Vercel**, **Cloudflare Pages**, or **GitHub Pages**.
