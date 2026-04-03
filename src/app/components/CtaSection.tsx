import { ArrowRight, CheckCircle2 } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-[160px] bg-[#0B0F1A] border-t border-white/[0.05] relative overflow-hidden">
      {/* Immersive Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-gradient-to-r from-[#00F5D4]/20 via-blue-700/20 to-purple-800/20 rounded-full blur-[160px] opacity-70 pointer-events-none mix-blend-screen" />
      
      {/* Background Dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_40%,transparent_100%)]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="p-[80px] md:p-[120px] rounded-[48px] bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.1] backdrop-blur-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,1),inset_0_1px_0_rgba(255,255,255,0.15)] text-center relative overflow-hidden">
          
          {/* Inner Light Sweep */}
          <div className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] animate-[shimmer_5s_infinite] pointer-events-none" />

          <h2 className="text-5xl md:text-[80px] font-bold text-white mb-8 tracking-tighter leading-[1.05]">
            Start Accepting Payments <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] via-cyan-200 to-white">in Minutes.</span>
          </h2>
          
          <p className="text-[#8B95A5] text-[22px] font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of modern businesses. Fast, secure, and reliable onboarding for enterprises of all sizes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <button className="w-full sm:w-auto px-12 py-6 rounded-[24px] bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] text-[#0B0F1A] text-xl font-bold shadow-[0_0_50px_-10px_rgba(0,245,212,0.8),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_0_80px_-10px_rgba(0,245,212,1),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-3 group hover:scale-[1.03] active:scale-[0.98]">
              Create Free Account
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="w-full sm:w-auto px-12 py-6 rounded-[24px] border border-white/[0.15] bg-white/[0.03] text-white hover:bg-white/[0.08] hover:border-white/[0.25] text-xl font-bold transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:scale-[1.03] active:scale-[0.98]">
              Contact Sales
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-[#8B95A5] text-[15px] font-light">
             <div className="flex items-center gap-2">
               <CheckCircle2 size={18} className="text-[#00F5D4]" />
               No hidden fees
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle2 size={18} className="text-[#00F5D4]" />
               Instant sandbox access
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle2 size={18} className="text-[#00F5D4]" />
               24/7 Expert support
             </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
