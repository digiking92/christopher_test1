import { ArrowRight, Settings, Cpu, ShieldCheck, Zap, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { VENTURES } from '../data';

interface HomeHeroProps {
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
  onSelectVenture?: (id: string) => void;
}

export default function HomeHero({ onNavigate, onSelectVenture }: HomeHeroProps) {
  // Testimonials matching Devsoses, Hodskey, Krossbell
  const testimonials = [
    {
      quote: "Christopher didn't just build our corporate website; he established our entire professional digital infrastructure. His background in industrial power systems resonated deeply with our own commitment to engineering rigor and precision.",
      author: "Engr. David S.",
      role: "Managing Director",
      company: "Devsoses International Limited"
    },
    {
      quote: "His strategic scoping proposal for our Oil & Gas learning platform was incredibly detailed. Christopher mapped out data flows and compliance metrics that saved us months of trial and error.",
      author: "Chief Charles H.",
      role: "Executive Director",
      company: "Hodskey Consultant Limited"
    },
    {
      quote: "An absolute professional. He built our global export portal exactly to the PRD specifications, delivering a lightweight, ultra-secure commodity trading platform ahead of schedule.",
      author: "Amadi K.",
      role: "Operations Lead",
      company: "Krossbell Global Limited"
    }
  ];

  return (
    <div id="home-view" className="bg-[#FCFBF9] text-slate-900 pt-24 min-h-screen">
      {/* Hero Section */}
      <section id="hero-section" className="relative px-6 md:px-12 py-16 md:py-28 max-w-7xl mx-auto border-b border-neutral-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col items-start space-y-6">
            {/* Eyebrow / Kicker */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded">
                Founder &middot; Builder &middot; Author
              </span>
              <span className="w-2 h-2 rounded-full bg-[#91DB2A] animate-pulse"></span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#0B1A36] font-bold tracking-tight leading-tight">
              Building the systems <br className="hidden sm:inline" />
              behind growth.
            </h1>

            {/* Subheadline (with verbatim tagline) */}
            <p className="font-sans text-lg md:text-xl text-neutral-600 leading-relaxed max-w-2xl">
              I build businesses, products, and systems that help people and organizations grow — from AI-powered web platforms to the ventures that run on them.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <button
                id="hero-view-work-btn"
                onClick={() => onNavigate('portfolio')}
                className="group flex items-center justify-center gap-2.5 px-6 py-4 rounded bg-[#0B1A36] text-white font-semibold text-sm uppercase tracking-wider hover:bg-[#91DB2A] hover:text-[#0B1A36] transition-all duration-300 shadow-md cursor-pointer"
              >
                View My Work
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                id="hero-explore-ventures-btn"
                onClick={() => onNavigate('ventures')}
                className="flex items-center justify-center gap-2.5 px-6 py-4 rounded border border-neutral-300 text-neutral-800 font-semibold text-sm uppercase tracking-wider hover:bg-neutral-50 hover:border-[#0B1A36] transition-all duration-300 cursor-pointer"
              >
                Explore Ventures
              </button>
            </div>
          </div>

          {/* Right Column: Systems Visual Grid (No "AI Slop" or mock logs, just clean architectural blocks of his DNA) */}
          <div className="lg:col-span-4 bg-white border border-neutral-200/80 p-8 rounded-lg shadow-sm flex flex-col justify-between h-80 relative overflow-hidden group">
            {/* Fine architectural guidelines */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-neutral-100"></div>
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-neutral-100"></div>
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-neutral-100"></div>
            <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-neutral-100"></div>

            <div className="space-y-4">
              <span className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase block">
                RIGOR COEFFICIENT
              </span>
              <div className="text-4xl font-serif text-[#0B1A36] font-bold italic">
                Rigor &times; AI
              </div>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Repositioning industrial power systems engineering standards to eliminate digital guesswork. Every platform is designed to be self-sustaining, secure, and transactional.
              </p>
            </div>

            <div className="pt-6 border-t border-neutral-100 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#0B1A36]">5</span>
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Active Ventures</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#0B1A36]">4</span>
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Selected Builds</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#0B1A36]">3</span>
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Books Authored</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser Section */}
      <section id="about-teaser" className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto border-b border-neutral-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold block mb-4">
              Our Intersection
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#0B1A36] leading-tight">
              A builder's perspective on digital growth.
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col items-start space-y-6">
            <p className="font-sans text-lg text-neutral-700 leading-relaxed">
              My work sits at the intersection of engineering discipline and modern building. I started in industrial power systems — environments where precision isn't optional — and brought that same rigor into building digital products, platforms, and companies with AI-native tools.
            </p>
            <p className="font-sans text-lg font-medium text-[#0B1A36] leading-relaxed">
              I don't just design websites. I build the businesses behind them.
            </p>
            <button
              id="about-read-story-btn"
              onClick={() => onNavigate('about')}
              className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0B1A36] hover:text-[#91DB2A] transition-colors group cursor-pointer pt-2"
            >
              Read My Story 
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Forms of Engagement Section (Inspired by faithohio.com) */}
      <section id="engagement-section" className="px-6 md:px-12 py-20 md:py-28 max-w-7xl mx-auto border-b border-neutral-200 bg-neutral-50/50">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
            FORMS OF ENGAGEMENT
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0B1A36] tracking-tight">
            How we can work together
          </h2>
          <p className="text-neutral-500 font-sans mt-3 text-sm max-w-xl mx-auto">
            Grounded engagement models designed to inject structural authority, rapid coding execution, and technical clarity into complex business ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Engagement 1 */}
          <div className="bg-white p-8 border border-neutral-200 rounded flex flex-col justify-between h-96 group hover:border-[#0B1A36] transition-all duration-300">
            <div>
              <div className="text-brand-navy font-serif text-3xl font-light mb-6 group-hover:text-brand-lime transition-colors">
                01/
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-4">
                Corporate Infrastructure
              </h3>
              <p className="text-neutral-500 font-sans text-sm leading-relaxed">
                Full-scale corporate platform builds engineered from the ground up. This includes domain strategy, custom secure email layout, transactional delivery routing, and legal compliance.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-navy hover:text-brand-lime transition-colors cursor-pointer"
            >
              Request Proposal &rarr;
            </button>
          </div>

          {/* Engagement 2 */}
          <div className="bg-white p-8 border border-neutral-200 rounded flex flex-col justify-between h-96 group hover:border-[#0B1A36] transition-all duration-300">
            <div>
              <div className="text-brand-navy font-serif text-3xl font-light mb-6 group-hover:text-brand-lime transition-colors">
                02/
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-4">
                SaaS MVP Development
              </h3>
              <p className="text-neutral-500 font-sans text-sm leading-relaxed">
                Translating product requirements documents into fast, robust, live software applications. Leveraging clean databases, Paystack payment networks, and Progressive Web App containers.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-navy hover:text-brand-lime transition-colors cursor-pointer"
            >
              Partner on MVP &rarr;
            </button>
          </div>

          {/* Engagement 3 */}
          <div className="bg-white p-8 border border-neutral-200 rounded flex flex-col justify-between h-96 group hover:border-[#0B1A36] transition-all duration-300">
            <div>
              <div className="text-brand-navy font-serif text-3xl font-light mb-6 group-hover:text-brand-lime transition-colors">
                03/
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-4">
                AI Tooling &amp; Training
              </h3>
              <p className="text-neutral-500 font-sans text-sm leading-relaxed">
                In-depth workshops and hands-on consulting detailing how teams can safely and reliably utilize AI tools (like Cursor, Claude Code, and Lovable) to multiply execution speeds by 10x.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-navy hover:text-brand-lime transition-colors cursor-pointer"
            >
              Book Coaching &rarr;
            </button>
          </div>

          {/* Engagement 4 */}
          <div className="bg-white p-8 border border-neutral-200 rounded flex flex-col justify-between h-96 group hover:border-[#0B1A36] transition-all duration-300">
            <div>
              <div className="text-brand-navy font-serif text-3xl font-light mb-6 group-hover:text-brand-lime transition-colors">
                04/
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-4">
                System Publishing
              </h3>
              <p className="text-neutral-500 font-sans text-sm leading-relaxed">
                Strategic consulting on nonfiction content architecture, publishing workflows, and WordPress automated content delivery plugins, modeled on results from TRACK.
              </p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-navy hover:text-brand-lime transition-colors cursor-pointer"
            >
              Get Book Guidance &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials-section" className="px-6 md:px-12 py-20 md:py-28 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
              SYSTEM PROOFS
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0B1A36] tracking-tight">
              Testimonials from the field
            </h2>
            <p className="text-neutral-500 font-sans mt-3 text-sm">
              True partnerships backed by tangible, real-world execution and systems built for growth.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="bg-white border border-neutral-200 p-6 rounded relative flex flex-col justify-between"
              >
                <div className="text-neutral-300 absolute right-4 top-4">
                  <Quote size={32} strokeWidth={1} />
                </div>
                <p className="font-sans text-sm text-neutral-600 leading-relaxed mb-6 italic pt-2">
                  "{t.quote}"
                </p>
                <div className="border-t border-neutral-100 pt-4">
                  <div className="font-serif font-bold text-sm text-brand-navy">{t.author}</div>
                  <div className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
