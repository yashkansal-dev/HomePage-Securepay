import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What is SecurePay?", a: "SecurePay is a unified financial infrastructure platform that allows businesses to accept payments, manage payouts, and build custom financial products with ease. We provide robust APIs and elegant dashboards for modern enterprises." },
  { q: "How long does onboarding take?", a: "For most businesses, onboarding is completely automated and takes less than 10 minutes. Enterprise accounts with custom requirements typically complete full technical onboarding within 2-3 business days." },
  { q: "What are your transaction fees?", a: "We offer transparent, volume-based pricing. Standard domestic transactions start at 1.5% + 20¢. Contact our sales team for custom enterprise rates tailored to your business model." },
  { q: "Is SecurePay PCI-DSS compliant?", a: "Yes, we are a PCI-DSS Level 1 compliant service provider. This is the highest level of certification available in the payments industry. Your data is encrypted and securely tokenized." },
  { q: "Do you support international payments?", a: "Absolutely. You can accept payments from customers in over 130 currencies with automatic conversion and competitive exchange rates seamlessly integrated into your checkout flow." },
  { q: "How does the refund process work?", a: "Refunds can be initiated directly from your merchant dashboard or via API. They typically process within 3-5 business days, depending on the customer's bank." }
];

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-[140px] bg-[#0D1322] border-t border-white/[0.05] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[800px] h-[400px] bg-[#00F5D4]/[0.03] rounded-[100%] blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto px-6 relative z-10"
      >
        <div className="text-center mb-[80px]">
          <h2 className="text-5xl md:text-[64px] font-bold text-white mb-8 tracking-tighter leading-tight">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] to-cyan-300">Questions</span>
          </h2>
          <p className="text-[#8B95A5] text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about integrating and scaling with SecurePay. Can't find the answer you're looking for? Reach out to our support team.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className={`border rounded-[24px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl overflow-hidden transition-all duration-300 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3)] ${activeIndex === i ? 'border-[#00F5D4]/40 bg-white/[0.06] shadow-[0_10px_40px_-10px_rgba(0,245,212,0.15)]' : 'border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15]'}`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-8 text-left group"
              >
                <span className={`text-[19px] font-semibold transition-colors duration-300 ${activeIndex === i ? 'text-white' : 'text-[#E2E8F0] group-hover:text-white'}`}>
                  {faq.q}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0 ml-4 ${activeIndex === i ? 'bg-[#00F5D4]/20 border-[#00F5D4]/50 text-[#00F5D4] shadow-[0_0_15px_rgba(0,245,212,0.3)]' : 'bg-white/5 border-white/10 text-[#8B95A5] group-hover:bg-white/10 group-hover:text-white group-hover:border-white/20'}`}>
                  <motion.div
                    animate={{ rotate: activeIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-8 pb-8 pt-2 text-[#8B95A5] text-[17px] leading-relaxed font-light">
                      <div className="w-full h-[1px] bg-gradient-to-r from-white/10 to-transparent mb-6" />
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
