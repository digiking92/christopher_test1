import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
}

export default function Header({ currentView, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: 'home' as const },
    { label: 'About', value: 'about' as const },
    { label: 'Ventures', value: 'ventures' as const },
    { label: 'Portfolio', value: 'portfolio' as const },
    { label: 'Writing', value: 'writing' as const },
    { label: 'Contact', value: 'contact' as const },
  ];

  const handleNavClick = (value: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => {
    onNavigate(value);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1A36]/95 backdrop-blur-md border-b border-[#91DB2A]/10 shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo / Identifier */}
        <button
          id="header-logo-btn"
          onClick={() => handleNavClick('home')}
          className="flex flex-col items-start text-left focus:outline-none group cursor-pointer"
        >
          <span className="font-serif text-lg font-bold text-white tracking-tight flex items-center gap-1.5">
            Christopher Uvwohwo
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#91DB2A]"></span>
          </span>
          <span className="font-mono text-[10px] tracking-widest text-[#91DB2A]/80 uppercase mt-0.5 group-hover:text-[#91DB2A] transition-colors">
            Founder &amp; Builder
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = currentView === item.value;
            return (
              <button
                key={item.value}
                id={`nav-btn-${item.value}`}
                onClick={() => handleNavClick(item.value)}
                className={`text-sm font-medium tracking-wide uppercase transition-all duration-200 relative py-1 focus:outline-none cursor-pointer ${
                  isActive
                    ? 'text-[#91DB2A]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#91DB2A]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            id="header-cta-btn"
            onClick={() => handleNavClick('contact')}
            className="flex items-center gap-2 px-4 py-2 rounded border border-[#91DB2A]/30 text-xs font-semibold uppercase tracking-wider text-[#91DB2A] hover:bg-[#91DB2A] hover:text-[#0B1A36] hover:border-[#91DB2A] transition-all duration-300 focus:outline-none cursor-pointer"
          >
            Let's Build <ArrowRight size={14} />
          </button>
        </div>

        {/* Mobile Hamburguer */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-neutral-300 hover:text-white focus:outline-none p-1 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B1A36] border-b border-[#91DB2A]/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {navItems.map((item) => {
                const isActive = currentView === item.value;
                return (
                  <button
                    key={item.value}
                    id={`mobile-nav-btn-${item.value}`}
                    onClick={() => handleNavClick(item.value)}
                    className={`text-left text-lg font-medium tracking-wide uppercase py-2 focus:outline-none cursor-pointer ${
                      isActive ? 'text-[#91DB2A] pl-2 border-l-2 border-[#91DB2A]' : 'text-neutral-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-neutral-800">
                <button
                  id="mobile-header-cta-btn"
                  onClick={() => handleNavClick('contact')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded bg-[#91DB2A] text-xs font-bold uppercase tracking-wider text-[#0B1A36] hover:bg-white transition-all duration-300 cursor-pointer"
                >
                  Let's Build Something <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
