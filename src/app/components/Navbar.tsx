import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoImg from "../../assets/cb8606f10cbc9f7680137f2e48005863310fc0b7.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F1A]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-[88px] flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/5 p-1 backdrop-blur-md border border-white/20 shadow-[0_0_20px_rgba(0,245,212,0.15)] group-hover:shadow-[0_0_25px_rgba(0,245,212,0.3)] transition-all duration-300 group-hover:scale-105">
            <img src={logoImg} alt="SecurePay Logo" className="w-full h-full object-contain" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-[#00F5D4] transition-colors">SecurePay</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-[#8B95A5] hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#00F5D4] hover:after:w-full after:transition-all after:duration-300">Products</a>
          <a href="#" className="text-sm font-medium text-[#8B95A5] hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#00F5D4] hover:after:w-full after:transition-all after:duration-300">Developers</a>
          <a href="#" className="text-sm font-medium text-[#8B95A5] hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#00F5D4] hover:after:w-full after:transition-all after:duration-300">Company</a>
          <a href="#" className="text-sm font-medium text-[#8B95A5] hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#00F5D4] hover:after:w-full after:transition-all after:duration-300">Pricing</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-sm font-medium text-white hover:text-[#00F5D4] transition-colors">Sign In</button>
          <button className="px-6 py-3 rounded-xl bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] text-[#0B0F1A] text-sm font-bold shadow-[0_0_20px_rgba(0,245,212,0.3),inset_0_1px_0_rgba(255,255,255,0.4)] hover:shadow-[0_0_30px_rgba(0,245,212,0.5),inset_0_1px_0_rgba(255,255,255,0.4)] hover:scale-[1.02] transition-all active:scale-[0.98]">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white hover:text-[#00F5D4] transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-[88px] left-0 right-0 bg-[#0B0F1A]/95 backdrop-blur-xl border-b border-white/[0.08] p-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-2 duration-300">
          <a href="#" className="text-base font-medium text-white p-2 hover:bg-white/5 rounded-lg transition-colors">Products</a>
          <a href="#" className="text-base font-medium text-white p-2 hover:bg-white/5 rounded-lg transition-colors">Developers</a>
          <a href="#" className="text-base font-medium text-white p-2 hover:bg-white/5 rounded-lg transition-colors">Company</a>
          <a href="#" className="text-base font-medium text-white p-2 hover:bg-white/5 rounded-lg transition-colors">Pricing</a>
          <hr className="border-white/10 my-2" />
          <button className="w-full text-left text-base font-medium text-white py-2 p-2 hover:bg-white/5 rounded-lg transition-colors">Sign In</button>
          <button className="w-full py-4 rounded-xl bg-gradient-to-b from-[#00F5D4] to-[#00d0b5] text-[#0B0F1A] text-base font-bold shadow-[0_0_20px_rgba(0,245,212,0.3)] hover:shadow-[0_0_30px_rgba(0,245,212,0.5)] transition-shadow">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
