import React, { useState, FormEvent } from 'react';
import { BookOpen, ShoppingBag, BellRing, BookCopy } from 'lucide-react';
import { motion } from 'motion/react';
import { BOOKS } from '../data';
import { Book } from '../types';

interface WritingViewProps {
  onNavigate: (view: 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact') => void;
}

export default function WritingView({ onNavigate }: WritingViewProps) {
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (subscribedEmail.trim()) {
      setSubscribeStatus('success');
      setTimeout(() => {
        setSubscribedEmail('');
        setSubscribeStatus('idle');
      }, 4000);
    }
  };

  return (
    <div id="writing-view" className="bg-[#FCFBF9] text-slate-900 pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="border-b border-neutral-200 pb-12 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
            PUBLISHED &amp; UPCOMING WORKS
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-navy max-w-3xl leading-tight">
            Systems of progress, bound and printed.
          </h1>
          <p className="font-sans text-neutral-500 mt-3 text-sm max-w-xl">
            Nonfiction manuals addressing execution discipline, systems psychology, and introversion. No abstract concepts — only concrete, actionable systems.
          </p>
        </div>

        {/* Books Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {BOOKS.map((book) => {
            const isComingSoon = book.status === 'Coming Soon';

            return (
              <div
                key={book.id}
                id={`book-card-${book.id}`}
                className="bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative group"
              >
                {/* Book Jacket Visual representation */}
                <div className="mb-6 relative">
                  {/* Decorative book cover with CSS gradients */}
                  <div
                    className={`w-full aspect-[3/4] rounded-md shadow-md bg-gradient-to-br ${book.coverColor} p-6 flex flex-col justify-between text-white relative overflow-hidden group-hover:shadow-xl transition-all duration-300`}
                  >
                    {/* Architectural guides inside the book jacket */}
                    <div className="absolute inset-0 border border-white/10 m-3 rounded pointer-events-none"></div>
                    <div className="absolute top-0 bottom-0 left-4 w-[1px] bg-white/5 pointer-events-none"></div>

                    {/* Spine Shadow Effect */}
                    <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-black/30 to-transparent"></div>

                    {/* Book Metadata */}
                    <div className="flex items-center justify-between relative z-10">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-white/50">
                        Christopher Uvwohwo
                      </span>
                      <BookOpen size={14} className="text-[#91DB2A]/80" />
                    </div>

                    {/* Book Cover Center text */}
                    <div className="my-auto space-y-2 relative z-10">
                      <h3 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight group-hover:scale-[1.02] transition-transform origin-left duration-300">
                        {book.title}
                      </h3>
                      <p className="font-sans text-[10px] text-neutral-300 tracking-wider font-light uppercase leading-snug">
                        {book.subtitle}
                      </p>
                    </div>

                    {/* Book Footnote / Badge */}
                    <div className="flex items-end justify-between relative z-10">
                      <span className="font-mono text-[8px] tracking-widest uppercase text-white/40">
                        SYSTEMS DIVISION
                      </span>
                      {isComingSoon ? (
                        <span className="font-mono text-[8px] font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                          COMING SOON
                        </span>
                      ) : (
                        <span className="font-mono text-[8px] font-bold text-[#91DB2A] uppercase tracking-widest bg-[#91DB2A]/10 px-2 py-0.5 rounded border border-[#91DB2A]/20">
                          RELEASED
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Book Details */}
                <div className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="font-serif text-xl font-bold text-brand-navy">
                      {book.title}
                    </h2>
                    <p className="font-sans text-xs text-neutral-500 font-medium italic">
                      {book.subtitle}
                    </p>
                    <p className="font-sans text-sm text-neutral-600 leading-relaxed pt-2">
                      {book.description}
                    </p>
                  </div>

                  {/* Buy / Notify Action CTA (Mirroring Faith Ohio block) */}
                  <div className="pt-6 border-t border-neutral-100">
                    {isComingSoon ? (
                      <button
                        onClick={() => {
                          const element = document.getElementById('writing-newsletter');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-amber-500/30 text-amber-600 hover:bg-amber-500/5 hover:border-amber-500 transition-colors text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Notify Upon Release <BellRing size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => onNavigate('contact')}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#0B1A36] text-white hover:bg-[#91DB2A] hover:text-[#0B1A36] transition-all duration-300 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Get a Printed Copy <ShoppingBag size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Release Newsletter Block */}
        <section
          id="writing-newsletter"
          className="bg-brand-navy text-white rounded-lg p-8 md:p-12 relative overflow-hidden border border-brand-navy"
        >
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#91DB2A_1px,transparent_1px)] [background-size:16px_16px] opacity-5"></div>

          <div className="relative z-10 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#91DB2A] font-semibold block mb-2">
              READER CIRCLE
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight mb-4">
              Get notified of new drafts &amp; physical chapters
            </h2>
            <p className="font-sans text-sm text-neutral-300 leading-relaxed mb-8">
              Join Christopher's private mailing list of builders, operators, and authors. No spam. Only book draft revisions, reading suggestions, and physical copy launch notifications for <em>Quiet Power, Loud Builds</em>.
            </p>

            {subscribeStatus === 'success' ? (
              <div className="bg-[#91DB2A]/10 border border-[#91DB2A]/30 p-4 rounded text-[#91DB2A] font-mono text-xs flex items-center gap-2.5">
                <BookCopy size={16} /> Subscribed successfully! You'll receive pre-release chapters as they go to press.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={subscribedEmail}
                  onChange={(e) => setSubscribedEmail(e.target.value)}
                  className="bg-white/10 text-white placeholder-white/40 border border-white/20 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#91DB2A] flex-1 font-sans"
                />
                <button
                  type="submit"
                  className="bg-[#91DB2A] text-[#0B1A36] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded hover:bg-white transition-all duration-300 cursor-pointer"
                >
                  Join Reader Circle
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
