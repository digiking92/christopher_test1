import { ArrowRight, Award, Shield, CheckCircle, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutViewProps {
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const credentials = [
    { title: "Certified Emerging Global Leader", desc: "Equipped with systems leadership and cross-cultural business strategy." },
    { title: "Life Skills Coach", desc: "Empowering individual builders and development teams with elite execution habits." },
    { title: "Business Strategist", desc: "Structuring operations, monetization models, and digital assets." }
  ];

  const coreBeliefs = [
    { title: "Understand the System First", desc: "No code or pixel is written without fully parsing the structural flows, user intents, and underlying metrics." },
    { title: "Absolute Precision over Hype", desc: "Vague slogans are discarded. We prioritize secure servers, clean code bases, fast load times, and transaction safeguards." },
    { title: "Execution is the Only Metric", desc: "Ideation is cheap. We measure success strictly through live deployments, working web systems, and registered users." }
  ];

  return (
    <div id="about-view" className="bg-[#FCFBF9] text-slate-900 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="border-b border-neutral-200 pb-12 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
            THE STORY BEHIND THE BUILD
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-navy max-w-3xl leading-tight">
            Repositioning precision engineering for digital ventures.
          </h1>
        </div>

        {/* Core Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Narrative (PRD Narrative) */}
          <div className="lg:col-span-7 space-y-6 text-neutral-700 font-sans text-base leading-relaxed">
            <p className="text-xl font-medium text-brand-navy font-serif leading-relaxed">
              I'm Christopher — a digital entrepreneur, agency founder, and author based in Nigeria.
            </p>
            <p>
              My background is in industrial power systems, where the standard for precision is unforgiving — systems either work or they fail, with no room for guesswork. I've carried that same discipline into building digital products: web platforms, SaaS tools, and automation systems built with modern AI-assisted development.
            </p>
            <p>
              Today I run <strong>Ctop Digital Agency</strong>, where I design and build websites, web apps, and digital infrastructure for clients across industries — from oil & gas to exotic pet care. Alongside client work, I build my own products: <strong>LearnWithChris</strong> (education), <strong>Vouch</strong> (testimonial collection SaaS), <strong>NicheListen</strong> (social listening and lead alerts), and <strong>Lumina Publish</strong> (AI content tools for WordPress).
            </p>
            <p>
              I am also a certified Emerging Global Leader, Life Skills Coach, and Business Strategist. I write extensively on growth and progress; my books include <em>TRACK</em> and <em>The Human Constant</em>, along with a forthcoming book on introversion for young people.
            </p>
            <p className="bg-white p-6 border-l-4 border-brand-navy rounded shadow-sm text-brand-navy italic font-serif">
              "Everything I build follows the same principle: understand the system, then build what makes it work better."
            </p>

            {/* Credentials / Badges section */}
            <div className="pt-10">
              <h3 className="font-serif text-xl font-bold text-brand-navy mb-6 flex items-center gap-2">
                <Award className="text-brand-lime" /> Formal Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {credentials.map((cred, i) => (
                  <div key={i} className="bg-white p-6 border border-neutral-200 rounded shadow-xs">
                    <h4 className="font-serif font-bold text-base text-brand-navy mb-1.5">{cred.title}</h4>
                    <p className="text-xs text-neutral-500 leading-relaxed">{cred.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Principles & Industrial Pedigree */}
          <div className="lg:col-span-5 space-y-8">
            {/* Principles Box */}
            <div className="bg-brand-navy text-white p-8 rounded shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-lime/10 rounded-full blur-2xl"></div>
              
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#91DB2A] font-semibold mb-6">
                CORE SYSTEM PRINCIPLES
              </h3>
              
              <div className="space-y-6">
                {coreBeliefs.map((belief, i) => (
                  <div key={i} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <h4 className="font-serif font-bold text-base text-white flex items-center gap-2">
                      <span className="text-[#91DB2A] text-sm font-mono">0{i+1}.</span> {belief.title}
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {belief.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Engineering Blueprint Card */}
            <div className="bg-white border border-neutral-200 p-8 rounded">
              <span className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase block mb-3">
                FOUNDER METHODOLOGY
              </span>
              <h3 className="font-serif text-lg font-bold text-brand-navy mb-4">
                The AI-Native Builder
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                As a developer who embraces AI building tools (Cursor, Claude Code, Lovable), Christopher represents the next wave of "vibe coders." He merges strict architectural plans with hyper-rapid deployment, ensuring platforms are delivered secure, tested, and fully functional in record time.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {['Supabase', 'Vercel', 'Next.js', 'Paystack', 'ZeptoMail', 'Contabo VPS'].map((tech) => (
                  <span key={tech} className="bg-neutral-100 text-neutral-700 font-mono text-[10px] px-2.5 py-1 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner at bottom */}
        <div className="bg-neutral-100 p-8 md:p-12 rounded mt-20 flex flex-col md:flex-row items-center justify-between gap-6 border border-neutral-200">
          <div>
            <h3 className="font-serif text-2xl font-bold text-brand-navy">Have a complex digital project in mind?</h3>
            <p className="text-neutral-500 text-sm mt-1">Let's audit your system requirements and map out the solution.</p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded bg-[#0B1A36] text-white font-semibold text-sm uppercase tracking-wider hover:bg-[#91DB2A] hover:text-[#0B1A36] transition-all duration-300 cursor-pointer"
          >
            Connect With Christopher <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
