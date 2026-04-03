import { motion } from "motion/react";
import { ArrowRight, PlayCircle } from "lucide-react";

export function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative pt-40 pb-[120px] md:pt-[240px] md:pb-[160px] overflow-hidden bg-[#0B0F1A]">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120vw] h-[800px] bg-gradient-to-b from-[#00F5D4]/15 via-blue-900/10 to-transparent blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
        {/* Left Text Content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-10 max-w-3xl"
        >
          <motion.div variants={item} className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#00F5D4]/20 bg-gradient-to-r from-[#00F5D4]/10 to-transparent backdrop-blur-md w-max shadow-[0_0_20px_rgba(0,245,212,0.1)]">
            <span className="relative flex h-2.5 w-2.5">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00F5D4] shadow-[0_0_8px_#00F5D4]"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00F5D4]">v2.0 Infrastructure Live</span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl md:text-[80px] font-bold tracking-tighter text-white leading-[1.05]">
            Payments Solution <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E2E8F0] to-[#8B95A5]">For Everyone</span>
          </motion.h1>

          <motion.p variants={item} className="text-xl md:text-2xl text-[#8B95A5] max-w-xl leading-relaxed font-light">
            Seamless payments, smart routing, secure infrastructure. Engineered to help your business scale without friction.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-center gap-5 pt-4">
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] text-[#0B0F1A] text-lg font-bold shadow-[0_0_40px_-10px_rgba(0,245,212,0.6),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_0_50px_-5px_rgba(0,245,212,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-3 group hover:scale-[1.02] active:scale-[0.98]">
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl border border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08] text-lg font-semibold transition-all flex items-center justify-center gap-3 backdrop-blur-xl hover:border-white/20 hover:scale-[1.02] active:scale-[0.98] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
              <PlayCircle size={22} className="text-[#00F5D4]" />
              Watch Demo
            </button>
          </motion.div>
        </motion.div>

        {/* Right 3D Visual Placeholder - Premium Feel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="relative lg:h-[700px] flex items-center justify-center perspective-[1000px]"
        >
          {/* Glowing Orb Network Placeholder */}
          <div className="relative w-full aspect-square max-w-[600px] preserve-3d animate-[float_6s_ease-in-out_infinite]">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00F5D4]/20 via-blue-500/10 to-transparent blur-[100px] rounded-full mix-blend-screen" />
            
            {/* Core Orb Multi-layered */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-gradient-to-br from-[#00F5D4] via-cyan-400 to-blue-600 blur-[60px] opacity-60 animate-[pulse_4s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-gradient-to-br from-[#00F5D4] to-cyan-200 shadow-[0_0_80px_rgba(0,245,212,0.8),inset_0_-20px_40px_rgba(0,0,0,0.4),inset_0_4px_10px_rgba(255,255,255,0.8)] border border-white/40 z-10 backdrop-blur-xl" />

            {/* Orbit Rings with depth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border-2 border-dashed border-white/10 z-0 animate-[spin_30s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-[#00F5D4]/20 z-0 animate-[spin_40s_linear_infinite_reverse] shadow-[inset_0_0_40px_rgba(0,245,212,0.1)]" />

            {/* Premium Connecting Nodes */}
            <div className="absolute top-[15%] left-[15%] p-4 rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 z-20 shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] animate-[float_4s_ease-in-out_infinite_0.5s]">
              <div className="w-5 h-5 rounded-full bg-blue-400 shadow-[0_0_20px_#60a5fa,inset_0_2px_4px_rgba(255,255,255,0.8)]" />
            </div>
            
            <div className="absolute bottom-[20%] right-[10%] p-5 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 z-20 shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] animate-[float_5s_ease-in-out_infinite_1s]">
               <div className="w-8 h-8 rounded-full bg-purple-400 shadow-[0_0_30px_#c084fc,inset_0_2px_4px_rgba(255,255,255,0.8)]" />
            </div>
            
            <div className="absolute bottom-[40%] left-[5%] p-3 rounded-xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 z-20 shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] animate-[float_3.5s_ease-in-out_infinite_1.5s]">
               <div className="w-3 h-3 rounded-full bg-[#00F5D4] shadow-[0_0_15px_#00F5D4,inset_0_2px_4px_rgba(255,255,255,0.8)]" />
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}
