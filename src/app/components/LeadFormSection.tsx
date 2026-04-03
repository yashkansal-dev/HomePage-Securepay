import { Lock, ShieldCheck } from "lucide-react";

export function LeadFormSection() {
  const inputBaseClass = "w-full bg-[#0B0F1A]/80 border border-white/[0.12] rounded-2xl px-6 py-5 text-white placeholder-[#8B95A5] focus:outline-none focus:ring-2 focus:ring-[#00F5D4]/40 focus:border-[#00F5D4]/80 focus:bg-[#0B0F1A] transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] font-light text-[17px]";

  return (
    <section className="py-[140px] md:py-[180px] bg-[#0B0F1A] border-t border-white/[0.05] relative z-10 overflow-hidden">
      {/* Premium Decorative Blur */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-900/10 via-[#00F5D4]/5 to-transparent rounded-full blur-[160px] pointer-events-none mix-blend-screen" />

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-20 items-center relative z-10">
        <div className="max-w-[600px]">
          <h2 className="text-5xl md:text-[64px] font-bold text-white mb-8 tracking-tighter leading-tight">
            Ready to scale your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-cyan-300">payments?</span>
          </h2>
          <p className="text-[#8B95A5] text-xl mb-[60px] leading-relaxed font-light">
            Talk to our experts about custom pricing, technical integrations, or building your unique financial stack.
          </p>
          
          <div className="flex flex-col gap-10">
            <div className="flex items-start gap-6 group cursor-pointer">
               <div className="w-[60px] h-[60px] rounded-[20px] bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/[0.15] flex items-center justify-center text-[#00F5D4] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-500">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
               </div>
               <div className="pt-2">
                 <p className="text-sm font-bold tracking-[0.1em] text-[#E2E8F0] uppercase mb-1">Call us directly</p>
                 <p className="text-xl text-[#8B95A5] font-light group-hover:text-white transition-colors">+1 (800) SECURE-PY</p>
               </div>
            </div>
            
            <div className="flex items-start gap-6 group cursor-pointer">
               <div className="w-[60px] h-[60px] rounded-[20px] bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/[0.15] flex items-center justify-center text-blue-400 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-500">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
               </div>
               <div className="pt-2">
                 <p className="text-sm font-bold tracking-[0.1em] text-[#E2E8F0] uppercase mb-1">Email support</p>
                 <p className="text-xl text-[#8B95A5] font-light group-hover:text-white transition-colors">hello@securepay.com</p>
               </div>
            </div>
          </div>
        </div>

        {/* Premium Form Container */}
        <div className="p-[40px] md:p-[64px] rounded-[40px] bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.08] backdrop-blur-2xl shadow-[0_32px_80px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] relative">
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-[2px] bg-gradient-to-br from-[#00F5D4]/30 to-blue-600/30 rounded-[42px] blur-md opacity-20 pointer-events-none" />
          
          <form className="relative flex flex-col gap-6 z-10" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold tracking-[0.05em] text-[#E2E8F0] mb-3 uppercase">Full Name</label>
              <input type="text" placeholder="John Doe" className={inputBaseClass} />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold tracking-[0.05em] text-[#E2E8F0] mb-3 uppercase">State</label>
                <input type="text" placeholder="California" className={inputBaseClass} />
              </div>
              <div>
                <label className="block text-sm font-bold tracking-[0.05em] text-[#E2E8F0] mb-3 uppercase">City</label>
                <input type="text" placeholder="San Francisco" className={inputBaseClass} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold tracking-[0.05em] text-[#E2E8F0] mb-3 uppercase">Services Interested In</label>
              <select className={`${inputBaseClass} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238B95A5%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:24px] bg-no-repeat bg-[right_24px_center] cursor-pointer`}>
                <option value="" disabled selected>Select a service</option>
                <option value="payments">Payments & Collections</option>
                <option value="banking">Banking Infrastructure</option>
                <option value="devices">Devices & POS</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold tracking-[0.05em] text-[#E2E8F0] mb-3 uppercase">Message</label>
              <textarea placeholder="Tell us about your requirements..." rows={4} className={`${inputBaseClass} resize-none`} />
            </div>

            <button type="submit" className="w-full py-5 mt-4 rounded-2xl bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] text-[#0B0F1A] text-[19px] font-bold shadow-[0_0_30px_rgba(0,245,212,0.4),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_0_50px_rgba(0,245,212,0.6),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]">
              <Lock size={20} className="text-[#0B0F1A]" />
              Submit Request
            </button>
            
            <div className="flex items-center justify-center gap-2 mt-4 text-[#8B95A5]">
              <ShieldCheck size={16} className="text-[#00F5D4]" />
              <p className="text-sm font-light">
                Secured by 256-bit encryption. Your data is safe.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
