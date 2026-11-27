import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, Layers, HelpCircle, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO } from '../data';
import { CaseStudy } from '../types';

interface PortfolioViewProps {
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
}

export default function PortfolioView({ onNavigate }: PortfolioViewProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'engineering' | 'saas' | 'consulting'>('all');
  const [expandedCaseStudy, setExpandedCaseStudy] = useState<string | null>(null);

  const filterTags = [
    { label: 'All Builds', value: 'all' as const },
    { label: 'Engineering & Trade', value: 'engineering' as const },
    { label: 'SaaS & Platforms', value: 'saas' as const },
    { label: 'Consulting & Scoping', value: 'consulting' as const },
  ];

  const getFilteredPortfolio = () => {
    switch (activeFilter) {
      case 'engineering':
        return PORTFOLIO.filter(item => item.id === 'devsoses' || item.id === 'krossbell');
      case 'saas':
        return PORTFOLIO.filter(item => item.id === 'learnwithchris-founder');
      case 'consulting':
        return PORTFOLIO.filter(item => item.id === 'hodskey');
      default:
        return PORTFOLIO;
    }
  };

  const handleToggleExpand = (id: string) => {
    setExpandedCaseStudy(expandedCaseStudy === id ? null : id);
  };

  return (
    <div id="portfolio-view" className="bg-[#FCFBF9] text-slate-900 pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="border-b border-neutral-200 pb-12 mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
            SELECTED CASE STUDIES
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-navy max-w-3xl leading-tight">
            Real problems, real builds, real results.
          </h1>
          <p className="font-sans text-neutral-500 mt-3 text-sm max-w-xl">
            A selective collection of corporate web platforms, strategic scoping, global export engines, and founder projects. No placeholders.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2 mb-12 pb-2 border-b border-neutral-100">
          {filterTags.map((tag) => (
            <button
              key={tag.value}
              id={`filter-btn-${tag.value}`}
              onClick={() => {
                setActiveFilter(tag.value);
                setExpandedCaseStudy(null); // collapse to avoid mismatch
              }}
              className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeFilter === tag.value
                  ? 'bg-brand-navy text-[#91DB2A]'
                  : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Portfolio Case Studies list */}
        <div className="space-y-6">
          {getFilteredPortfolio().map((project) => {
            const isExpanded = expandedCaseStudy === project.id;
            const isFounderProject = project.id === 'learnwithchris-founder';

            return (
              <div
                key={project.id}
                id={`portfolio-card-${project.id}`}
                className={`bg-white border rounded-lg overflow-hidden transition-all duration-300 ${
                  isExpanded
                    ? 'border-brand-navy ring-1 ring-brand-navy/10 shadow-md'
                    : 'border-neutral-200 hover:border-neutral-300'
                }`}
              >
                {/* Header Summary Row */}
                <div
                  className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer select-none"
                  onClick={() => handleToggleExpand(project.id)}
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-semibold bg-neutral-100 px-2 py-1 rounded">
                        {project.industry}
                      </span>
                      {isFounderProject && (
                        <span className="font-mono text-[10px] text-brand-navy bg-brand-lime/20 border border-brand-lime px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                          Founder Project
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-2xl font-bold text-brand-navy">
                      {project.clientName}
                    </h2>

                    <div className="text-xs text-neutral-500 font-mono flex items-center gap-2">
                      <span>Role: {project.role}</span>
                      <span>&bull;</span>
                      <span>Year: {project.year}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                      {isExpanded ? 'Collapse Details' : 'View Full Case Study'}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-brand-navy hover:bg-neutral-100 transition-colors">
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </div>
                </div>

                {/* Expanded Detailed Area */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`portfolio-details-${project.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="border-t border-neutral-100"
                    >
                      <div className="p-6 md:p-8 bg-neutral-50/50 space-y-8">
                        {/* Split Problem & Solution */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* The Problem */}
                          <div className="space-y-3 bg-white p-6 border border-neutral-200 rounded">
                            <h3 className="font-mono text-[10px] text-red-600 font-bold uppercase tracking-widest">
                              The System Problem
                            </h3>
                            <p className="font-sans text-sm text-neutral-600 leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          {/* The Solution */}
                          <div className="space-y-3 bg-white p-6 border border-brand-navy rounded">
                            <h3 className="font-mono text-[10px] text-green-600 font-bold uppercase tracking-widest">
                              The Engineered Solution
                            </h3>
                            <p className="font-sans text-sm text-neutral-700 leading-relaxed">
                              {project.solution}
                            </p>
                          </div>
                        </div>

                        {/* Technologies Used */}
                        <div className="space-y-3">
                          <h3 className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold">
                            Technologies &amp; Scopes Integrated
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="bg-[#0B1A36] text-white font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Tangible Results */}
                        {project.results && project.results.length > 0 && (
                          <div className="space-y-4">
                            <h3 className="font-mono text-[10px] text-[#0B1A36] uppercase tracking-widest font-bold">
                              Tangible Results &amp; Deliverables
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              {project.results.map((result, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white p-4 border border-neutral-200 rounded flex gap-3 items-start shadow-xs"
                                >
                                  <CheckCircle2 size={16} className="text-[#91DB2A] shrink-0 mt-0.5" />
                                  <p className="font-sans text-xs text-neutral-600 leading-relaxed">
                                    {result}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              referrerPolicy="no-referrer"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#0B1A36] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#91DB2A] hover:text-[#0B1A36] transition-all duration-300"
                            >
                              Launch Corporate Website <ArrowUpRight size={14} />
                            </a>
                          ) : (
                            <span className="font-mono text-xs text-neutral-400 italic">
                              * Scoping files, system architectural diagrams, and legal drafts are strictly private under active NDA.
                            </span>
                          )}

                          <button
                            onClick={() => onNavigate('contact')}
                            className="text-xs font-bold uppercase tracking-wider text-brand-navy hover:text-brand-lime transition-colors"
                          >
                            Inquire about similar builds &rarr;
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
