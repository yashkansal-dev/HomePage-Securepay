import { ShieldCheck, Lock, Activity, Award } from "lucide-react";
import { motion } from "motion/react";

export function TrustSection() {
  return (
    <section className="py-[140px] bg-[#0D1322] border-t border-white/[0.05] relative z-10">
      {/* Background Soft Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-gradient-to-b from-[#00F5D4]/[0.05] to-transparent blur-[140px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 flex flex-col gap-[100px] relative z-10"
      >
        
        {/* Row 1: Partner Logos */}
        <div className="flex flex-col items-center gap-10">
          <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-[#8B95A5] uppercase text-center">Trusted by forward-thinking industry leaders</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-[120px] opacity-[0.4] grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-[1000ms] ease-out">
            <LogoPlaceholder name="ACME Corp" />
            <LogoPlaceholder name="GlobalBank" />
            <LogoPlaceholder name="FinTech X" />
            <LogoPlaceholder name="NexusTech" />
            <LogoPlaceholder name="AeroPay" />
          </div>
        </div>

        {/* Row 2: Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard value="2500+" label="Active Merchants" />
          <StatCard value="₹1,200 Cr+" label="Transactions Processed" />
          <StatCard value="4.7/5" label="App Store Rating" />
        </div>

        {/* Row 3: Security Badges */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-12">
          <SecurityBadge icon={<ShieldCheck size={20} />} text="PCI-DSS Compliant" />
          <SecurityBadge icon={<Award size={20} />} text="RBI Aligned" />
          <SecurityBadge icon={<Lock size={20} />} text="Encrypted Infrastructure" />
          <SecurityBadge icon={<Activity size={20} />} text="24×7 Monitoring" />
        </div>
      </motion.div>
    </section>
  );
}

function LogoPlaceholder({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 font-bold text-xl md:text-2xl text-white tracking-tighter hover:scale-105 transition-transform duration-500">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/30 to-white/5 border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]" />
      {name}
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="group flex flex-col items-center justify-center p-12 rounded-[32px] bg-gradient-to-b from-white/[0.04] to-transparent border-t border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] text-center relative overflow-hidden backdrop-blur-xl hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_rgba(0,245,212,0.15),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-700 ease-out cursor-default">
      {/* Glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00F5D4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <h3 className="text-[40px] md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-4 relative z-10 drop-shadow-sm group-hover:text-white group-hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-500">
        {value}
      </h3>
      <p className="text-[17px] text-[#8B95A5] font-light tracking-wide relative z-10 group-hover:text-[#E2E8F0] transition-colors duration-500">{label}</p>
    </div>
  );
}

function SecurityBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="group flex items-center gap-3 px-6 py-4 rounded-full bg-white/[0.03] border border-white/[0.08] text-[#00F5D4] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-white/[0.08] hover:border-[#00F5D4]/40 hover:scale-105 transition-all duration-300 cursor-default backdrop-blur-md">
      <div className="group-hover:animate-pulse">{icon}</div>
      <span className="text-[15px] font-semibold text-[#E2E8F0] tracking-wide group-hover:text-white transition-colors">{text}</span>
    </div>
  );
}
