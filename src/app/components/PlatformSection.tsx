import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CreditCard, Landmark, Smartphone, ArrowRight, Zap, Scan, RefreshCcw, FileText, Globe, Building, AppWindow, Volume2 } from "lucide-react";

export function PlatformSection() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, label: "Payments & Collections", icon: <CreditCard size={18} /> },
    { id: 1, label: "Banking & Core Infrastructure", icon: <Landmark size={18} /> },
    { id: 2, label: "Devices & Enablement", icon: <Smartphone size={18} /> },
  ];

  const content = [
    [
      { title: "Online Payments", desc: "Accept cards, UPI, net banking, and wallets seamlessly securely.", icon: <Globe className="text-[#00F5D4]" size={24} /> },
      { title: "QR Code Payments", desc: "Dynamic and static UPI QR codes for instant physical and digital collections.", icon: <Scan className="text-yellow-400" size={24} /> },
      { title: "Auto Collect", desc: "Virtual accounts for automated reconciliation of NEFT, RTGS, and IMPS.", icon: <RefreshCcw className="text-green-400" size={24} /> },
      { title: "BBPS Platform", desc: "Bharat Bill Payment System integration for recurring utility collections.", icon: <FileText className="text-purple-400" size={24} /> },
    ],
    [
      { title: "Payout System", desc: "Send money instantly to vendors, partners, and employees 24/7.", icon: <ArrowRight className="text-[#00F5D4]" size={24} /> },
      { title: "UPI Switch", desc: "Direct integration with NPCI for unmatched uptime and success rates.", icon: <Zap className="text-cyan-400" size={24} /> },
      { title: "Merchant Platform", desc: "White-labeled dashboard to manage sub-merchants and settlements.", icon: <Building className="text-orange-400" size={24} /> },
    ],
    [
      { title: "POS Solutions", desc: "Android-powered terminal ecosystem built for modern retail spaces.", icon: <Smartphone className="text-pink-400" size={24} /> },
      { title: "Mobile Apps", desc: "Native SDKs for iOS and Android to build seamless checkout experiences.", icon: <AppWindow className="text-blue-400" size={24} /> },
      { title: "Soundbox", desc: "Instant audio alerts for successful payments to build merchant trust.", icon: <Volume2 className="text-cyan-400" size={24} /> },
    ]
  ];

  return (
    <section className="py-[140px] bg-[#0B0F1A] border-t border-white/[0.05] relative z-10 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00F5D4]/10 rounded-full blur-[160px] pointer-events-none mix-blend-screen" />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="text-center mb-[80px]">
          <h2 className="text-5xl md:text-[64px] font-bold text-white mb-8 tracking-tighter leading-tight">
            One platform. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] via-cyan-200 to-blue-400">Every payment solution.</span>
          </h2>
          <p className="text-[#8B95A5] max-w-3xl mx-auto text-xl font-light leading-relaxed">
            Build, scale, and manage your entire financial stack from a single, unified dashboard designed for modern enterprises.
          </p>
        </div>

        {/* Premium Tabs */}
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 mb-[80px]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-3 px-8 py-5 rounded-[20px] text-[16px] font-bold transition-all duration-300 relative overflow-hidden ${
                activeTab === tab.id
                  ? "text-[#0B0F1A]"
                  : "bg-white/[0.03] border border-white/[0.08] text-[#8B95A5] hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] hover:scale-[1.02]"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-3">
                 {tab.icon}
                 {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="min-h-[400px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 md:grid-cols-2 ${content[activeTab].length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-6`}
            >
              {content[activeTab].map((item, idx) => (
                <div key={idx} className="group p-10 rounded-[32px] bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.08] hover:border-[#00F5D4]/40 hover:bg-white/[0.08] transition-all duration-500 cursor-pointer backdrop-blur-xl relative overflow-hidden shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_rgba(0,245,212,0.2),inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00F5D4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/[0.15] flex items-center justify-center mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] relative z-10 group-hover:scale-110 transition-transform duration-500 group-hover:border-[#00F5D4]/30">
                    {item.icon}
                  </div>
                  
                  <h3 className="text-[22px] font-bold text-white mb-4 tracking-tight relative z-10 group-hover:text-[#00F5D4] transition-colors">{item.title}</h3>
                  <p className="text-[#8B95A5] text-[17px] leading-relaxed relative z-10 group-hover:text-[#E2E8F0] transition-colors font-light">{item.desc}</p>
                  
                  <div className="mt-8 flex items-center text-[#00F5D4] text-[15px] font-bold relative z-10 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 gap-2">
                    Explore API <ArrowRight size={18} />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
