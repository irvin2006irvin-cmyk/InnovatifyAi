import { Zap, Twitter, Linkedin, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#080812]">
      <div className="container-xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button onClick={() => handleNav('home')} className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-glow-blue">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                Innovatify<span className="text-brand-400">AI</span>
              </span>
            </button>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              AI-powered automation for local businesses. One monthly payment. No setup fees. Everything you need to grow.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Linkedin, Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.1] hover:border-white/20 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-3">
              {[['Home', 'home'], ['About', 'about'], ['Contact', 'contact']].map(([label, page]) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-3">
              {[['Services', 'services'], ['Pricing', 'pricing']].map(([label, page]) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-slate-400 hover:text-white text-sm transition-colors duration-200">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Industries</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              {['Gyms & Fitness', 'Dental Clinics', 'Hair Salons', 'Car Rentals', 'Consultants', 'Local Services'].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} InnovatifyAI. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-slate-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
