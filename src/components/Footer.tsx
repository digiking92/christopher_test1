interface FooterProps {
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
  onSelectVenture?: (id: string) => void;
}

export default function Footer({ onNavigate, onSelectVenture }: FooterProps) {
  const handleVentureClick = (id: string, url: string | undefined) => {
    if (onSelectVenture) {
      onSelectVenture(id);
    }
    onNavigate('ventures');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#0B1A36] text-white border-t border-[#91DB2A]/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Part */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          {/* Logo & Manifesto Column */}
          <div className="md:col-span-5 flex flex-col items-start">
            <span className="font-serif text-2xl font-bold tracking-tight mb-2">
              Christopher Uvwohwo
              <span className="inline-block w-2 h-2 rounded-full bg-[#91DB2A] ml-1"></span>
            </span>
            <p className="text-neutral-400 font-sans text-sm leading-relaxed max-w-sm mb-6">
              Nigerian digital entrepreneur, systems-thinker, and builder. Carrying the uncompromising precision of industrial power systems into elite digital ventures, SaaS tools, and technical education.
            </p>
            <div className="flex gap-4">
              <span className="text-xs font-mono text-[#91DB2A]/90 bg-[#91DB2A]/5 px-2.5 py-1 rounded border border-[#91DB2A]/10">
                LAGOS, NIGERIA
              </span>
              <span className="text-xs font-mono text-neutral-400 bg-neutral-900/50 px-2.5 py-1 rounded border border-neutral-800">
                BUILDER-FIRST
              </span>
            </div>
          </div>

          {/* Three columns of Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Ventures */}
            <div className="flex flex-col space-y-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#91DB2A] uppercase">
                Ventures
              </span>
              <ul className="flex flex-col space-y-2.5 text-sm">
                <li>
                  <button
                    onClick={() => handleVentureClick('ctop-digital', 'https://ctopdigital.com')}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Ctop Digital
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleVentureClick('learn-with-chris', 'https://learnwithchris.co')}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    LearnWithChris
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleVentureClick('vouch', undefined)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Vouch SaaS
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleVentureClick('nichelisten', undefined)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    NicheListen
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleVentureClick('lumina-publish', undefined)}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Lumina Publish
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Work & Writing */}
            <div className="flex flex-col space-y-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#91DB2A] uppercase">
                Work &amp; Thoughts
              </span>
              <ul className="flex flex-col space-y-2.5 text-sm">
                <li>
                  <button
                    onClick={() => { onNavigate('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Case Studies
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { onNavigate('writing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Books &amp; Writing
                  </button>
                </li>
                <li>
                  <span className="text-neutral-500 line-through text-xs italic">
                    Speaking (Soon)
                  </span>
                </li>
                <li>
                  <span className="text-neutral-500 line-through text-xs italic">
                    Insights (Soon)
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3: Connect */}
            <div className="flex flex-col space-y-4 col-span-2 sm:col-span-1">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#91DB2A] uppercase">
                Connect
              </span>
              <ul className="flex flex-col space-y-2.5 text-sm">
                <li>
                  <button
                    onClick={() => { onNavigate('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    About Christopher
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { onNavigate('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="text-neutral-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Get in Touch
                  </button>
                </li>
                <li className="pt-2 text-xs text-neutral-400 font-mono">
                  Direct Inquiries:
                  <a
                    href="mailto:christopherdaniel725@gmail.com"
                    className="block text-[#91DB2A] hover:underline hover:text-[#91DB2A]/80 transition-colors mt-0.5"
                  >
                    christopherdaniel725@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500 font-mono gap-4">
          <div>
            &copy; {currentYear} Christopher Uvwohwo. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <span className="text-neutral-600">Built with supreme precision &amp; AI-native engineering discipline</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
