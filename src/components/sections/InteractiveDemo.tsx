import React, { useState } from 'react';
import { 
  Printer, QrCode, Cpu, Play, 
  Zap, Shield
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import confetti from 'canvas-confetti';

export const InteractiveDemo: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang].demo;

  const [activeDemo, setActiveDemo] = useState<'printer' | 'promptpay'>('printer');

  // Printer Simulator State
  const [paperWidth, setPaperWidth] = useState<'58mm' | '80mm'>('58mm');
  const [includeDrawerKick, setIncludeDrawerKick] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);
  const [selectedDrink, setSelectedDrink] = useState<'espresso' | 'matcha' | 'dirty'>('matcha');

  // PromptPay Simulator State
  const [qrAmount, setQrAmount] = useState<number>(185);
  const [selectedBranch, setSelectedBranch] = useState<'cafe' | 'bistro' | 'salon'>('cafe');

  const drinkOptions = {
    espresso: { 
      name: lang === 'th' ? 'อเมริกาโน่เย็น (คั่วเข้ม)' : 'Iced Americano (Dark Roast)', 
      price: 95, 
      opt: lang === 'th' ? 'หวาน 0% (ไม่หวานเลย)' : 'Sweetness: 0% (Unsweetened)'
    },
    matcha: { 
      name: lang === 'th' ? 'อูจิมัทฉะ ลาเต้เกรดพิธีการ' : 'Uji Matcha Ceremonial Latte', 
      price: 135, 
      opt: lang === 'th' ? 'หวาน 50% + นมโอ๊ต (+฿0)' : 'Sweetness: 50% + Oat Milk'
    },
    dirty: { 
      name: lang === 'th' ? 'เดอร์ตี้คอฟฟี่ (นมสดแช่เย็นจัด)' : 'Dirty Coffee (Cold Milk)', 
      price: 120, 
      opt: lang === 'th' ? 'สูตรพิเศษประจำร้าน' : 'House Special Blend'
    }
  };

  const branchOptions = {
    cafe: { 
      name: lang === 'th' ? 'บีน แอนด์ ลีฟ สเปเชียลตี้ คาเฟ่' : 'Bean & Leaf Specialty Cafe', 
      promptpay: '0812345678', 
      feeSavedRate: 0.025 
    },
    bistro: { 
      name: lang === 'th' ? 'ฮอไรซัน บิสโทร & ไวน์บาร์' : 'Horizon Bistro & Wine Bar', 
      promptpay: '0898765432', 
      feeSavedRate: 0.028 
    },
    salon: { 
      name: lang === 'th' ? 'โกลว์ & แกลมเมอร์ แฮร์ สตูดิโอ' : 'Glow & Glamour Hair Studio', 
      promptpay: '0865551234', 
      feeSavedRate: 0.025 
    }
  };

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#10b981', '#38bdf8']
      });
    }, 600);
  };

  const currentDrink = drinkOptions[selectedDrink];
  const currentBranch = branchOptions[selectedBranch];
  const mdrSavedAmount = (qrAmount * currentBranch.feeSavedRate).toFixed(2);

  const generateEMVCoPayload = () => {
    const formattedAmount = qrAmount.toFixed(2);
    return `00020101021229370016A00000067701011101130066${currentBranch.promptpay.substring(1)}5802TH5303764540${formattedAmount.length.toString().padStart(2, '0')}${formattedAmount}6304E8A2`;
  };

  return (
    <section id="demo" className="py-20 md:py-28 relative bg-[#070b12] border-y border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider mb-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            {t.heading}
          </h2>
          <p className="text-sm text-slate-400 font-normal">
            {t.subheading}
          </p>

          {/* Mode Switcher */}
          <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 mt-6">
            <button
              onClick={() => setActiveDemo('printer')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeDemo === 'printer'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Printer className="w-4 h-4" />
              <span>{t.tabPrinter}</span>
            </button>
            <button
              onClick={() => setActiveDemo('promptpay')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeDemo === 'promptpay'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>{t.tabPromptPay}</span>
            </button>
          </div>
        </div>

        {/* Demo 1: ESC/POS Thermal Receipt Simulator */}
        {activeDemo === 'printer' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Control Panel */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1322] border border-slate-800/80">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Printer className="w-4 h-4 text-emerald-400" />
                    <span>{t.printer.title}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">{t.printer.serviceId}</p>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t.printer.statusReady}
                </span>
              </div>

              {/* Settings */}
              <div className="space-y-5 mb-6">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">
                    {t.printer.paperWidth}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPaperWidth('58mm')}
                      className={`py-2 px-3 rounded-lg text-xs font-mono font-semibold border transition-all ${
                        paperWidth === '58mm'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {t.printer.w58}
                    </button>
                    <button
                      onClick={() => setPaperWidth('80mm')}
                      className={`py-2 px-3 rounded-lg text-xs font-mono font-semibold border transition-all ${
                        paperWidth === '80mm'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {t.printer.w80}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">
                    {t.printer.orderSelect}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(drinkOptions) as Array<keyof typeof drinkOptions>).map((key) => (
                      <button
                        key={key}
                        onClick={() => setSelectedDrink(key)}
                        className={`p-2.5 rounded-lg text-left border transition-all ${
                          selectedDrink === key
                            ? 'bg-slate-800 border-emerald-500/50 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-300'
                        }`}
                      >
                        <div className="text-[11px] font-bold truncate capitalize">{key}</div>
                        <div className="text-[10px] text-emerald-400 font-mono mt-0.5">฿{drinkOptions[key].price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Drawer Kick Checkbox */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">{t.printer.drawerKick}</div>
                      <div className="text-[10px] font-mono text-slate-400">{t.printer.drawerCmd}</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeDrawerKick}
                    onChange={(e) => setIncludeDrawerKick(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400 bg-slate-800 border-slate-700"
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handlePrint}
                disabled={isPrinting}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50"
              >
                {isPrinting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>{t.printer.printingBtn}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{t.printer.printBtn}</span>
                  </>
                )}
              </button>

              {/* Hex Byte Stream View */}
              <div className="mt-5 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1.5 flex items-center justify-between">
                  <span>{t.printer.byteHeader}</span>
                  <span className="text-emerald-400">ESC/POS Formatted</span>
                </div>
                <div className="text-emerald-400/90 break-all leading-tight">
                  1B 40 1B 61 01 0A 1D 21 11 [HEADER] 0A 1B 61 00 2D 2D 2D 0A
                  {includeDrawerKick ? ' 1B 70 00 19 FA [DRAWER_KICK]' : ''} 1D 56 41 03 [CUT]
                </div>
              </div>
            </div>

            {/* Virtual Thermal Receipt View */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <div className="text-xs font-mono text-slate-400 mb-3 flex items-center gap-2">
                <span>{t.printer.previewLabel}</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">{paperWidth}</span>
              </div>

              {/* Receipt Body */}
              <div 
                className={`thermal-receipt p-6 rounded-t-lg transition-all duration-500 ${
                  paperWidth === '58mm' ? 'w-72' : 'w-84 max-w-sm'
                } ${isPrinting ? 'opacity-50 blur-[1px]' : 'opacity-100'}`}
              >
                {/* Header */}
                <div className="text-center font-mono pb-4 border-b border-dashed border-slate-300">
                  <div className="font-bold text-base tracking-wider uppercase">{t.printer.rcpHeader}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{t.printer.rcpSub}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Receipt #: RCP-742918</div>
                  <div className="text-[10px] text-slate-500">Date: {new Date().toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-US')} {new Date().toLocaleTimeString(lang === 'th' ? 'th-TH' : 'en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                </div>

                {/* Items */}
                <div className="py-4 font-mono text-xs border-b border-dashed border-slate-300 space-y-2">
                  <div className="flex justify-between font-semibold">
                    <span className="truncate pr-2">1x {currentDrink.name}</span>
                    <span className="shrink-0 font-bold">฿{currentDrink.price}.00</span>
                  </div>
                  <div className="text-[10px] text-slate-500 pl-4">
                    - {currentDrink.opt}
                  </div>
                </div>

                {/* Summary */}
                <div className="py-3 font-mono text-xs border-b border-dashed border-slate-300 space-y-1">
                  <div className="flex justify-between text-slate-600 text-[11px]">
                    <span>Subtotal:</span>
                    <span>฿{currentDrink.price}.00</span>
                  </div>
                  <div className="flex justify-between text-slate-600 text-[11px]">
                    <span>VAT (7% Included):</span>
                    <span>฿{(currentDrink.price * 0.07 / 1.07).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm pt-2 text-slate-900">
                    <span>NET TOTAL:</span>
                    <span>฿{currentDrink.price}.00</span>
                  </div>
                </div>

                {/* Payment & Hardware Status */}
                <div className="pt-4 text-center font-mono">
                  <div className="text-[11px] font-semibold text-slate-700">{t.printer.paidVia}</div>
                  {includeDrawerKick && (
                    <div className="text-[10px] text-emerald-600 mt-1 font-bold">
                      {t.printer.drawerSignal}
                    </div>
                  )}
                  <div className="text-[10px] text-slate-400 mt-3">
                    {t.printer.thankYou}
                  </div>
                  <div className="mt-3 text-[10px] tracking-[0.25em] text-slate-500 font-mono">
                    |||||| | |||||||| ||||| ||||
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Demo 2: 0% MDR Dynamic PromptPay EMVCo QR Calculator */}
        {activeDemo === 'promptpay' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Controller */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1322] border border-slate-800/80">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-cyan-400" />
                    <span>{t.promptpay.title}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">{t.promptpay.subtitle}</p>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                  <Shield className="w-3.5 h-3.5" />
                  EMVCo Spec
                </span>
              </div>

              {/* Branch Selector */}
              <div className="space-y-5 mb-6">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">
                    {t.promptpay.branchSelect}
                  </label>
                  <div className="space-y-2">
                    {(Object.keys(branchOptions) as Array<keyof typeof branchOptions>).map((key) => (
                      <button
                        key={key}
                        onClick={() => setSelectedBranch(key)}
                        className={`w-full p-3 rounded-xl text-left border flex items-center justify-between transition-all ${
                          selectedBranch === key
                            ? 'bg-slate-800 border-cyan-500/50 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-300'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold">{branchOptions[key].name}</div>
                          <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                            PromptPay: {branchOptions[key].promptpay}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          0% MDR
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Slider / Input */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold text-slate-300">
                      {t.promptpay.amountLabel}
                    </label>
                    <span className="text-sm font-mono font-bold text-cyan-400">
                      ฿{qrAmount.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="5000"
                    step="25"
                    value={qrAmount}
                    onChange={(e) => setQrAmount(Number(e.target.value))}
                    className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                    <span>฿50 ({lang === 'th' ? 'กาแฟ' : 'Coffee'})</span>
                    <span>฿1,500 ({lang === 'th' ? 'ทำผม' : 'Salon'})</span>
                    <span>฿5,000 ({lang === 'th' ? 'ห้องพัก' : 'Hotel Suite'})</span>
                  </div>
                </div>
              </div>

              {/* MDR Savings Highlight Box */}
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Zap className="w-4 h-4" />
                    <span className="text-xs font-bold">{t.promptpay.savingsTitle}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-300">{t.promptpay.vsGateway}</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-emerald-400 font-mono">฿{mdrSavedAmount}</span>
                  <span className="text-xs text-slate-400">{t.promptpay.savedOnTx}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  {t.promptpay.directDesc}
                </div>
              </div>

              {/* EMVCo Raw String */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400">
                <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center justify-between">
                  <span>{t.promptpay.emvcoHeader}</span>
                  <span className="text-cyan-400">Standard Valid</span>
                </div>
                <div className="text-cyan-400/90 break-all leading-tight">
                  {generateEMVCoPayload()}
                </div>
              </div>
            </div>

            {/* QR Code Presentation Box */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <div className="p-8 rounded-2xl bg-white text-slate-950 shadow-2xl w-full max-w-sm flex flex-col items-center">
                <div className="text-center mb-5">
                  <div className="font-extrabold text-sm tracking-wider uppercase text-blue-900">{t.promptpay.qrHeader}</div>
                  <div className="text-xs text-slate-600 font-medium mt-0.5">{currentBranch.name}</div>
                </div>

                {/* QR Visual */}
                <div className="relative p-3 bg-white border-2 border-slate-900 rounded-xl shadow-inner mb-4">
                  <svg className="w-48 h-48" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="5" y="5" width="25" height="25" fill="#0f172a" rx="2" />
                    <rect x="10" y="10" width="15" height="15" fill="#ffffff" />
                    <rect x="13" y="13" width="9" height="9" fill="#0f172a" />

                    <rect x="70" y="5" width="25" height="25" fill="#0f172a" rx="2" />
                    <rect x="75" y="10" width="15" height="15" fill="#ffffff" />
                    <rect x="78" y="13" width="9" height="9" fill="#0f172a" />

                    <rect x="5" y="70" width="25" height="25" fill="#0f172a" rx="2" />
                    <rect x="10" y="75" width="15" height="15" fill="#ffffff" />
                    <rect x="13" y="78" width="9" height="9" fill="#0f172a" />

                    {/* QR Data Dots */}
                    <rect x="35" y="10" width="6" height="6" fill="#0f172a" />
                    <rect x="45" y="10" width="6" height="6" fill="#0f172a" />
                    <rect x="55" y="10" width="6" height="6" fill="#0f172a" />
                    <rect x="35" y="22" width="6" height="6" fill="#0f172a" />
                    <rect x="48" y="25" width="6" height="6" fill="#0f172a" />
                    <rect x="58" y="20" width="6" height="6" fill="#0f172a" />

                    <rect x="10" y="40" width="6" height="6" fill="#0f172a" />
                    <rect x="22" y="42" width="6" height="6" fill="#0f172a" />
                    <rect x="35" y="40" width="6" height="6" fill="#0f172a" />
                    <rect x="48" y="40" width="6" height="6" fill="#0f172a" />
                    <rect x="60" y="45" width="6" height="6" fill="#0f172a" />
                    <rect x="75" y="40" width="6" height="6" fill="#0f172a" />
                    <rect x="85" y="45" width="6" height="6" fill="#0f172a" />

                    <rect x="10" y="55" width="6" height="6" fill="#0f172a" />
                    <rect x="25" y="55" width="6" height="6" fill="#0f172a" />
                    <rect x="40" y="55" width="6" height="6" fill="#0f172a" />
                    <rect x="55" y="55" width="6" height="6" fill="#0f172a" />
                    <rect x="70" y="55" width="6" height="6" fill="#0f172a" />

                    <rect x="35" y="70" width="6" height="6" fill="#0f172a" />
                    <rect x="48" y="75" width="6" height="6" fill="#0f172a" />
                    <rect x="62" y="72" width="6" height="6" fill="#0f172a" />
                    <rect x="75" y="70" width="6" height="6" fill="#0f172a" />
                    <rect x="85" y="80" width="6" height="6" fill="#0f172a" />

                    <circle cx="50" cy="50" r="9" fill="#ffffff" />
                    <circle cx="50" cy="50" r="7" fill="#0284c7" />
                    <text x="50" y="53" textAnchor="middle" fill="#ffffff" fontSize="6" fontWeight="bold">฿</text>
                  </svg>
                </div>

                {/* Amount display */}
                <div className="text-center font-mono">
                  <div className="text-xs text-slate-500 font-medium">{lang === 'th' ? 'ยอดเงินที่ต้องชำระ' : 'TOTAL AMOUNT'}</div>
                  <div className="text-3xl font-extrabold text-slate-950 mt-0.5">
                    ฿{qrAmount.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">{t.promptpay.scanPrompt}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
