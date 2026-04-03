import { motion } from "motion/react";
import { User, Landmark, ShieldCheck, Store, CheckCircle, ArrowRight, Zap, ArrowDown } from "lucide-react";

export function FlowSection() {
  const nodeClass = "w-[88px] h-[88px] md:w-[120px] md:h-[120px] rounded-[32px] bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.1] flex flex-col items-center justify-center gap-3 z-10 backdrop-blur-2xl shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden group hover:border-[#00F5D4]/60 hover:bg-white/[0.08] hover:-translate-y-1 transition-all duration-500 ease-out cursor-default hover:shadow-[0_20px_50px_-10px_rgba(0,245,212,0.2),inset_0_1px_0_rgba(255,255,255,0.2)]";
  const iconClass = "text-[#8B95A5] group-hover:text-[#00F5D4] transition-colors duration-500 md:w-10 md:h-10 group-hover:scale-110";
  const labelClass = "text-[11px] md:text-[13px] font-bold text-[#8B95A5] uppercase tracking-[0.1em] group-hover:text-white transition-colors duration-500";

  return (
    <section className="py-[140px] md:py-[200px] bg-[#0D1322] border-t border-white/[0.05] relative overflow-hidden">
      {/* Background Deep Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-[#00F5D4]/[0.08] via-blue-600/[0.05] to-purple-600/[0.05] rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="text-center mb-[100px] md:mb-[140px] relative z-10">
          <h2 className="text-5xl md:text-[64px] font-bold text-white mb-8 tracking-tighter leading-tight">
            See it in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-cyan-300">action.</span>
          </h2>
          <p className="text-[#8B95A5] text-xl font-light max-w-3xl mx-auto leading-relaxed">
            Experience the speed and security of our unified infrastructure as transactions flow seamlessly from user to merchant.
          </p>
        </div>

        {/* Interactive Diagram Container */}
        <div className="relative max-w-[1000px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 mb-[140px] px-4 md:px-16">
          
          {/* Premium Glowing Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-white/[0.03] mx-20 md:mx-40 z-0 overflow-hidden rounded-full">
             <motion.div 
               animate={{ x: ["-200%", "300%"] }}
               transition={{ duration: 4, ease: "linear", repeat: Infinity }}
               className="h-full w-[300px] bg-gradient-to-r from-transparent via-[#00F5D4] to-transparent blur-[2px] shadow-[0_0_25px_#00F5D4]"
             />
          </div>

          {/* Nodes */}
          <div className={nodeClass}>
            <User className={iconClass} />
            <span className={labelClass}>User</span>
          </div>

          <motion.div 
             animate={{ opacity: [0.2, 0.8, 0.2] }}
             transition={{ duration: 3, repeat: Infinity }}
             className="text-[#00F5D4]/50 z-10 relative md:rotate-0"
          >
             <div className="absolute inset-0 bg-[#00F5D4]/20 blur-[15px] rounded-full" />
             <ArrowRight size={32} className="hidden md:block drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
             <ArrowDown size={32} className="block md:hidden drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
          </motion.div>

          <div className={nodeClass}>
            <Landmark className={iconClass} />
            <span className={labelClass}>Bank</span>
          </div>

          <motion.div 
             animate={{ opacity: [0.2, 0.8, 0.2] }}
             transition={{ duration: 3, repeat: Infinity, delay: 0.75 }}
             className="text-[#00F5D4]/50 z-10 relative md:rotate-0"
          >
             <div className="absolute inset-0 bg-[#00F5D4]/20 blur-[15px] rounded-full" />
             <ArrowRight size={32} className="hidden md:block drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
             <ArrowDown size={32} className="block md:hidden drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
          </motion.div>

          {/* Core SecurePay Node with Pulse */}
          <div className={`${nodeClass} scale-110 md:scale-[1.3] border-[#00F5D4]/60 bg-gradient-to-b from-[#0B0F1A]/95 to-[#0F1524]/95 shadow-[0_0_80px_rgba(0,245,212,0.25),inset_0_0_40px_rgba(0,245,212,0.1),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_0_100px_rgba(0,245,212,0.4),inset_0_0_60px_rgba(0,245,212,0.2),inset_0_1px_0_rgba(255,255,255,0.3)]`}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#00F5D4]/15 to-transparent opacity-80" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] bg-[radial-gradient(circle_at_center,rgba(0,245,212,0.15)_0%,transparent_70%)] animate-pulse" />
            
            <ShieldCheck className="text-[#00F5D4] md:w-14 md:h-14 z-10 drop-shadow-[0_0_20px_rgba(0,245,212,0.6)] group-hover:scale-110 transition-transform duration-500" />
            <span className="text-[12px] md:text-[14px] font-extrabold text-white uppercase tracking-[0.2em] z-10 drop-shadow-md">SecurePay</span>
          </div>

          <motion.div 
             animate={{ opacity: [0.2, 0.8, 0.2] }}
             transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
             className="text-[#00F5D4]/50 z-10 relative md:rotate-0"
          >
             <div className="absolute inset-0 bg-[#00F5D4]/20 blur-[15px] rounded-full" />
             <ArrowRight size={32} className="hidden md:block drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
             <ArrowDown size={32} className="block md:hidden drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]" />
          </motion.div>

          {/* Merchant Node with Success Check */}
          <div className={`${nodeClass} relative`}>
             <Store className={iconClass} />
             <span className={labelClass}>Merchant</span>
             
             {/* Premium Success Indicator */}
             <motion.div 
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1] }}
               transition={{ duration: 0.6, delay: 2.5, repeat: Infinity, repeatDelay: 3.5, ease: "easeOut" }}
               className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] flex items-center justify-center shadow-[0_0_30px_rgba(0,245,212,0.8),inset_0_1px_0_rgba(255,255,255,0.4)] border border-[#00F5D4]/50 z-20"
             >
               <CheckCircle size={24} className="text-[#0B0F1A]" />
             </motion.div>
          </div>
        </div>

        <div className="text-center relative z-10">
           <button className="w-full sm:w-auto px-12 py-6 rounded-[24px] bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] text-[#0B0F1A] text-xl font-bold shadow-[0_0_40px_-10px_rgba(0,245,212,0.6),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_0_60px_-5px_rgba(0,245,212,0.8),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-3 mx-auto group hover:scale-[1.03] active:scale-[0.98]">
              <Zap size={24} className="text-[#0B0F1A]" />
              Start accepting payments instantly
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
      </motion.div>
    </section>
  );
}
