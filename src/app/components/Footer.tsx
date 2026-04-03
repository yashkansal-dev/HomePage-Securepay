import { Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B0F1A] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-[#00F5D4] to-blue-600 flex items-center justify-center">
                <div className="w-2 h-2 bg-[#0B0F1A] rounded-sm" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">SecurePay</span>
            </div>
            <p className="text-[#8B95A5] text-sm leading-relaxed max-w-sm mb-6">
              The unified payment infrastructure for modern businesses. Fast, secure, and built to scale globally.
            </p>
            <div className="flex items-center gap-4 text-[#8B95A5]">
               <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
               <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
               <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Products</h4>
            <ul className="flex flex-col gap-3 text-sm text-[#8B95A5]">
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Payment Gateway</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Smart Routing</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Virtual Accounts</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Payouts API</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Smart POS</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Developers</h4>
            <ul className="flex flex-col gap-3 text-sm text-[#8B95A5]">
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">GitHub</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-[#8B95A5]">
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#00F5D4] transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs text-[#8B95A5]">
          <p>© {new Date().getFullYear()} SecurePay Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
