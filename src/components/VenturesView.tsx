import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, HelpCircle, Star, Sparkles, Megaphone, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { VENTURES } from '../data';

interface VenturesViewProps {
  selectedVentureId?: string;
  onClearSelection?: () => void;
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
}

export default function VenturesView({ selectedVentureId, onClearSelection, onNavigate }: VenturesViewProps) {
  const [activeVenture, setActiveVenture] = useState<string | null>(selectedVentureId || null);
  const cardsRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    if (selectedVentureId) {
      setActiveVenture(selectedVentureId);
      setTimeout(() => {
        const element = cardsRefs.current[selectedVentureId];
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
      if (onClearSelection) {
        onClearSelection();
      }
    }
  }, [selectedVentureId]);

  // Icons matching the ventures
  const getVentureIcon = (id: string) => {
    switch (id) {
      case 'ctop-digital':
        return <Megaphone className="text-[#91DB2A] w-5 h-5" />;
      case 'learn-with-chris':
        return <CheckCircle2 className="text-[#91DB2A] w-5 h-5" />;
      case 'vouch':
        return <Star className="text-white w-5 h-5" />;
      case 'nichelisten':
        return <Sparkles className="text-[#91DB2A] w-5 h-5" />;
      case 'lumina-publish':
        return <HelpCircle className="text-amber-400 w-5 h-5" />;
      default:
        return <Sparkles className="text-brand-lime w-5 h-5" />;
    }
  };

  return (
    <div id="ventures-view" className="bg-[#FCFBF9] text-slate-900 pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="border-b border-neutral-200 pb-12 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
            THE VENTURE DECK
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-navy max-w-3xl leading-tight">
            Companies, products, and systems in current operation.
          </h1>
          <p className="font-sans text-neutral-500 mt-3 text-sm max-w-xl">
            Christopher operates strictly as a builder-founder. These digital vehicles represent core engines built to scale services, automate publishing, and protect income.
          </p>
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Interactive List of Cards */}
          <div className="lg:col-span-8 space-y-8">
            {VENTURES.map((venture) => {
              const isSelected = activeVenture === venture.id;
              return (
                <div
                  key={venture.id}
                  id={`venture-card-${venture.id}`}
                  ref={(el) => (cardsRefs.current[venture.id] = el)}
                  onClick={() => setActiveVenture(venture.id)}
                  className={`bg-white p-8 border rounded-lg shadow-xs transition-all duration-300 cursor-pointer relative ${
                    isSelected
                      ? 'border-brand-navy ring-2 ring-brand-navy/10 translate-x-1'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {/* Status Tag */}
                  {venture.status && (
                    <span className="absolute top-6 right-6 font-mono text-[9px] uppercase tracking-widest bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-bold">
                      {venture.status}
                    </span>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                    {/* Logo block */}
                    <div className={`w-14 h-14 rounded flex items-center justify-center font-serif text-lg font-bold shrink-0 shadow-sm ${venture.logoBg}`}>
                      {venture.logoText}
                    </div>

                    {/* Content */}
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <h2 className="font-serif text-2xl font-bold text-brand-navy">
                          {venture.name}
                        </h2>
                        {getVentureIcon(venture.id)}
                      </div>

                      <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                        {venture.role}
                      </div>

                      <p className="font-sans text-sm text-neutral-600 font-medium leading-relaxed">
                        {venture.tagline}
                      </p>

                      <p className="font-sans text-xs text-neutral-500 leading-relaxed pt-1">
                        {venture.description}
                      </p>

                      {/* CTA Link */}
                      <div className="pt-4 flex items-center gap-4">
                        {venture.isPublic && venture.url ? (
                          <a
                            href={venture.url}
                            target="_blank"
                            referrerPolicy="no-referrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0B1A36] hover:text-[#91DB2A] transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Visit Platform <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('contact');
                            }}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-brand-navy transition-colors"
                          >
                            Inquire for Early Access &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Panel / Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="bg-brand-navy text-white p-8 rounded shadow-md border border-brand-navy relative overflow-hidden">
              {/* Architecture grid background effect */}
              <div className="absolute inset-0 bg-[radial-gradient(#91DB2A_1px,transparent_1px)] [background-size:16px_16px] opacity-5"></div>

              <span className="font-mono text-[10px] tracking-widest text-[#91DB2A] uppercase block mb-3 relative z-10">
                VENTURE PORTFOLIO MATRIX
              </span>
              <h3 className="font-serif text-xl font-bold mb-4 relative z-10">
                Strategic Syndicate
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-6 relative z-10">
                Christopher's companies act as interconnected gears. Ctop Digital feeds SaaS opportunities; LearnWithChris educates builders to leverage them; NicheListen, Vouch, and Lumina Publish provide the utility to optimize execution.
              </p>

              <div className="space-y-4 relative z-10">
                <div className="border-t border-white/10 pt-4">
                  <div className="text-xs font-semibold text-[#91DB2A] font-mono">CLIENT SERVICES</div>
                  <div className="text-sm font-serif font-medium mt-1">Ctop Digital Agency</div>
                  <p className="text-[11px] text-neutral-400 mt-0.5">High-end architecture, domain infrastructure, custom CMS and platform delivery.</p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="text-xs font-semibold text-[#91DB2A] font-mono">EDUCATIONAL HUB</div>
                  <div className="text-sm font-serif font-medium mt-1">LearnWithChris</div>
                  <p className="text-[11px] text-neutral-400 mt-0.5">Practical courses on AI building, legal systems, transaction routing, and protections.</p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="text-xs font-semibold text-[#91DB2A] font-mono">SAAS PRODUCTS</div>
                  <div className="text-sm font-serif font-medium mt-1">Vouch &amp; NicheListen</div>
                  <p className="text-[11px] text-neutral-400 mt-0.5">Automating testimonial proof points and mining high-intent leads in real-time.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
