import { motion } from "motion/react";
import { Code2, BookOpen, Wrench, ArrowRight } from "lucide-react";

export function DeveloperSection() {
  const cards = [
    { title: "Integrations", icon: <Code2 className="text-[#00F5D4]" size={28} />, desc: "Drop-in SDKs and robust libraries for React, Node, Python, and more." },
    { title: "API Reference", icon: <BookOpen className="text-blue-400" size={28} />, desc: "Comprehensive documentation for all endpoints with real-time examples." },
    { title: "Dev Studio", icon: <Wrench className="text-purple-400" size={28} />, desc: "Fully isolated sandbox environment to test webhooks and webhooks." },
  ];

  return (
    <section className="py-[140px] bg-[#0B0F1A] border-t border-white/[0.05] relative overflow-hidden">
      {/* Developer Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00F5D405_1px,transparent_1px),linear-gradient(to_bottom,#00F5D405_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="text-center mb-[100px]">
          <p className="text-[13px] font-bold tracking-[0.2em] text-[#00F5D4] uppercase mb-6 font-mono bg-[#00F5D4]/10 border border-[#00F5D4]/20 py-2.5 px-5 rounded-full inline-block shadow-[0_0_20px_rgba(0,245,212,0.15)] backdrop-blur-md">For Developers</p>
          <h2 className="text-5xl md:text-[64px] font-bold text-white mb-8 tracking-tighter leading-tight">
            Built by developers. <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-blue-400">For developers.</span>
          </h2>
          <p className="text-[#8B95A5] text-xl font-light max-w-3xl mx-auto leading-relaxed">
            Integrate powerful financial infrastructure with elegant, thoughtfully designed APIs built for modern engineering teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-[80px]">
          {cards.map((c, i) => (
            <motion.a 
              key={i} 
              href="#" 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="flex flex-col p-10 rounded-[32px] bg-[#0F1524] border border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#00F5D4]/40 hover:shadow-[0_20px_50px_-10px_rgba(0,245,212,0.15),inset_0_1px_0_rgba(255,255,255,0.08)] hover:-translate-y-2 transition-all duration-500 ease-out group relative overflow-hidden cursor-pointer"
            >
              {/* Premium Inner Glow */}
              <div className="absolute -right-16 -top-16 w-56 h-56 bg-gradient-to-bl from-[#00F5D4]/20 to-transparent rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="mb-10 flex justify-between items-start relative z-10">
                <div className="w-[72px] h-[72px] rounded-[24px] bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/[0.15] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:scale-110 group-hover:border-[#00F5D4]/40 group-hover:shadow-[0_0_25px_rgba(0,245,212,0.2),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-500">
                  {c.icon}
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-[#00F5D4]/10 group-hover:border-[#00F5D4]/30 transition-colors duration-500">
                   <ArrowRight size={20} className="text-[#8B95A5] group-hover:text-[#00F5D4] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
              </div>
              <h3 className="text-[22px] font-bold text-white mb-4 tracking-tight relative z-10 group-hover:text-[#00F5D4] transition-colors duration-500">{c.title}</h3>
              <p className="text-[16px] text-[#8B95A5] font-light leading-relaxed relative z-10 group-hover:text-[#E2E8F0] transition-colors duration-500 font-mono opacity-80">{c.desc}</p>
            </motion.a>
          ))}
        </div>

        <div className="text-center">
          <button className="px-10 py-5 rounded-[20px] border border-white/[0.15] bg-gradient-to-b from-white/[0.05] to-white/[0.01] text-white hover:bg-white/[0.1] hover:border-[#00F5D4]/50 text-[17px] font-bold transition-all shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] inline-flex items-center gap-3 group hover:scale-[1.02] active:scale-[0.98]">
            <Code2 size={20} className="text-[#00F5D4]" />
            View Developer Docs <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
