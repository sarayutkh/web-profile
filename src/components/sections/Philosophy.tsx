import React from 'react';
import { Compass, ShieldCheck, Banknote, Zap, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';

export const Philosophy: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].values;

  const pillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      title: lang === 'th' ? "เร่งความเร็ว 10x ด้วย Multi-AI Pair Programming" : "10x Velocity via Multi-AI Pair Programming",
      description: lang === 'th' 
        ? "การดึงจุดเด่นเฉพาะของ Frontier LLMs (Claude คิดสถาปัตยกรรมลึก, Gemini วิเคราะห์เอกสารสเปกยาวทั้งโปรเจกต์, ChatGPT ขึ้นโครงสร้างและอัลกอริทึม) ช่วยให้ส่งมอบระบบองค์กรขนาดใหญ่ได้เร็วกว่าเดิม 10 เท่า โดยยังคงความปลอดภัยและคุณภาพสถาปัตยกรรมระดับสูงด้วยการตรวจสอบของมนุษย์ (Human-in-the-Loop)"
        : "Harnessing the specialized strengths of Frontier LLMs (Claude for deep architectural reasoning, Gemini for large-context specification analysis, ChatGPT for rapid prototyping) allows delivering complex, type-safe enterprise platforms at 10x velocity — while maintaining strict human-in-the-loop oversight on security and hardware byte protocols."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: lang === 'th' ? "ความทนทานหน้างานต้องมาก่อนข้อสมมติฐาน" : "Frontline Resilience Over Assumptions",
      description: lang === 'th'
        ? "ในร้านอาหารหรือร้านค้า สัญญาณอินเทอร์เน็ตมักจะหลุดในช่วงเวลาเร่งด่วนเสมอ ระบบจึงต้องถูกออกแบบให้เป็น Offline-First ตั้งแต่ต้น (IndexedDB / Dexie.js) เพื่อให้แคชเชียร์คิดเงินและพิมพ์ใบเสร็จได้อย่างต่อเนื่องโดยไม่มีสะดุด"
        : "In high-volume retail or restaurants, network connection will fail at the worst possible moment. Software must be architected offline-first by default (IndexedDB / Dexie.js) so staff can continue ringing sales and printing receipts without skipping a beat."
    },
    {
      icon: <Banknote className="w-5 h-5 text-cyan-400" />,
      title: lang === 'th' ? "การลดต้นทุนแฝงของธุรกิจโดยตรง" : "Direct Cost Optimization",
      description: lang === 'th'
        ? "วิศวกรรมซอฟต์แวร์ที่ดีต้องช่วยปกป้องกำไรของผู้ประกอบการ การเชื่อมต่อระบบ PromptPay EMVCo QR ตรงเข้าหน้า POS ช่วยตัดค่าธรรมเนียมรูดบัตร 2.5%–3.0% (0% MDR) และส่งเงินตรงเข้าบัญชีสาขาทันทีโดยไม่ต้องรอรอบเคลียร์เงิน"
        : "Software engineering should directly protect merchant profit margins. By integrating EMVCo Dynamic PromptPay QR directly into the POS flow, we eliminate 2.5%–3.0% third-party card processing fees (0% MDR) and route funds straight to the branch account."
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: lang === 'th' ? "ความเร็วและสรีรศาสตร์ของแคชเชียร์ (Sub-Second)" : "Sub-Second Cashier Ergonomics",
      description: lang === 'th'
        ? "การคลิกเมาส์เกินความจำเป็นทุกครั้งทำให้เสียเวลาช่วงคิวแน่น ผมให้ความสำคัญกับจอแบ่งส่วน Split-View, คีย์ลัดแป้นพิมพ์ (F2 ค้นหา, Space คิดเงิน, Esc เคลียร์บิล), ดักจับบาร์โค้ด และการสลับกะด้วย PIN 6 หลักเพื่อความเร็วสูงสุด"
        : "Every unnecessary mouse click costs seconds during rush hours. I prioritize split-view layouts, keyboard hotkeys (F2 Search, Space Checkout, Esc Clear), barcode scanner triggers, and 6-digit fast PIN switching to keep lines moving fast."
    },
    {
      icon: <Layers className="w-5 h-5 text-indigo-400" />,
      title: lang === 'th' ? "ฐานราก Multi-Tenant ที่ปรับเปลี่ยนได้ยืดหยุ่น" : "Adaptable Multi-Tenant Foundations",
      description: lang === 'th'
        ? "แทนที่จะต้องเขียนระบบแยกกันระหว่างร้านอาหาร ซาลอน หรือโรงแรม การออกแบบฐานข้อมูล Multi-Tenant ที่รัดกุมช่วยให้ระบบเดียวสามารถปรับเปลี่ยน UI และกฎธุรกิจได้ตามรูปแบบของกิจการอย่างเป็นธรรมชาติ"
        : "Rather than building separate bespoke systems for restaurants, salons, and hotels, a well-modeled multi-tenant database enables a single unified engine to reshape its UI and business rules dynamically based on the merchant concept."
    }
  ];

  return (
    <section id="values" className="py-20 md:py-28 relative bg-[#070b12] border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            {t.heading}
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed font-normal">
            {t.subheading}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl bg-[#0d1322] border transition-all flex flex-col justify-start ${
                i === 0 
                  ? 'border-purple-500/30 bg-gradient-to-br from-[#0d1322] to-[#141026] sm:col-span-2 lg:col-span-2 shadow-lg shadow-purple-950/20' 
                  : 'border-slate-800/80 hover:border-slate-700/80'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                {pillar.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
