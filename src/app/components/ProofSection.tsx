import { Headphones, Rocket, Server, LineChart } from "lucide-react";
import { motion } from "motion/react";

export function ProofSection() {
  const features = [
    { icon: <Headphones className="text-[#00F5D4]" size={32} />, title: "24×7 Support", desc: "Dedicated technical and account management teams round the clock." },
    { icon: <Rocket className="text-blue-400" size={32} />, title: "Fast Onboarding", desc: "Start accepting payments in minutes with fully automated KYC." },
    { icon: <Server className="text-purple-400" size={32} />, title: "Enterprise Reliability", desc: "99.99% uptime SLA with active-active redundant infrastructure." },
    { icon: <LineChart className="text-pink-400" size={32} />, title: "Real-time Insights", desc: "Actionable analytics and automated reconciliation at your fingertips." },
  ];

  return (
    <section className="py-[140px] bg-[#0D1322] border-t border-white/[0.05] relative overflow-hidden">
      {/* Background Subtle Gradient line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="text-center mb-[100px]">
          <h2 className="text-5xl md:text-[64px] font-bold text-white mb-8 tracking-tighter leading-tight">
            Built for scale. Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-cyan-300">trust.</span>
          </h2>
          <p className="text-[#8B95A5] text-xl font-light max-w-3xl mx-auto leading-relaxed">
            Experience unmatched reliability with a distributed architecture designed to handle millions of concurrent transactions effortlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="flex flex-col p-10 rounded-[32px] bg-white/[0.02] border border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#00F5D4]/40 hover:bg-white/[0.04] hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_rgba(0,245,212,0.15),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-500 ease-out group backdrop-blur-xl relative overflow-hidden"
            >
              {/* Premium hover glow effect */}
              <div className="absolute -top-[100px] -right-[100px] w-[200px] h-[200px] bg-gradient-to-bl from-white/[0.15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full blur-[40px] pointer-events-none" />
              
              <div className="w-[80px] h-[80px] rounded-[24px] bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/[0.15] flex items-center justify-center mb-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:scale-110 group-hover:border-[#00F5D4]/40 group-hover:shadow-[0_0_30px_rgba(0,245,212,0.2),inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-500 relative z-10">
                {f.icon}
              </div>
              <h3 className="text-[22px] font-bold text-white mb-4 tracking-tight relative z-10 group-hover:text-[#00F5D4] transition-colors duration-500">{f.title}</h3>
              <p className="text-[17px] text-[#8B95A5] font-light leading-relaxed flex-grow relative z-10 group-hover:text-[#E2E8F0] transition-colors duration-500">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
