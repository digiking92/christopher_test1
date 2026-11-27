import React, { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Client Project');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    // Simulate elite submission with precision
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('christopherdaniel725@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="contact-view" className="bg-[#FCFBF9] text-slate-900 pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="border-b border-neutral-200 pb-12 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#0B1A36] font-semibold bg-[#0B1A36]/5 px-3 py-1 rounded inline-block mb-4">
            SECURE DIRECT CHANNELS
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-navy max-w-3xl leading-tight">
            Let's Build Something.
          </h1>
          <p className="font-sans text-neutral-500 mt-3 text-sm max-w-xl">
            Whether it's a project, a partnership, or a conversation — reach out.
          </p>
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-white p-8 border border-neutral-200 rounded-lg shadow-xs">
            {submitted ? (
              <div id="contact-success" className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-[#91DB2A]/20 text-brand-navy rounded-full flex items-center justify-center mx-auto border border-[#91DB2A]/40">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-brand-navy">
                    Inquiry Routed Successfully
                  </h3>
                  <p className="text-sm text-neutral-500 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-brand-navy">{name}</strong>. Your message regarding <strong className="text-brand-navy">{inquiryType}</strong> has been secured and logged. Christopher will respond within 24 working hours.
                  </p>
                </div>

                {/* Styled Receipt of message */}
                <div className="bg-neutral-50 p-6 rounded border border-neutral-200 text-left max-w-md mx-auto text-xs space-y-2 font-mono">
                  <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider pb-1 border-b border-neutral-200">
                    TRANSACTION INQUIRY LOG
                  </div>
                  <div><span className="text-neutral-400">sender:</span> {email}</div>
                  <div><span className="text-neutral-400">topic:</span> {inquiryType}</div>
                  <div><span className="text-neutral-400">timestamp:</span> {new Date().toLocaleString()}</div>
                  <div className="pt-2 text-neutral-600 line-clamp-3 italic">
                    "{message}"
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-6 py-3 rounded bg-brand-navy text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-lime hover:text-brand-navy transition-all duration-300 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="font-mono text-[10px] font-bold text-brand-navy uppercase tracking-widest block">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-neutral-50 text-slate-900 border border-neutral-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-navy focus:bg-white transition-all font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="font-mono text-[10px] font-bold text-brand-navy uppercase tracking-widest block">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. john@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-50 text-slate-900 border border-neutral-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-navy focus:bg-white transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Dropdown - Reach out category */}
                <div className="space-y-2">
                  <label htmlFor="contact-category" className="font-mono text-[10px] font-bold text-brand-navy uppercase tracking-widest block">
                    What are you reaching out about?
                  </label>
                  <select
                    id="contact-category"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-neutral-50 text-slate-900 border border-neutral-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-navy focus:bg-white transition-all font-sans"
                  >
                    <option value="Client Project">Client Project (Agency Consultation)</option>
                    <option value="Venture Partnership">Venture Partnership / Co-Founding</option>
                    <option value="Speaking / Workshop">Speaking &amp; Advanced Workshop</option>
                    <option value="Other">Other Inquiries</option>
                  </select>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="font-mono text-[10px] font-bold text-brand-navy uppercase tracking-widest block">
                    Message Description
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    placeholder="Describe the system requirements, the problem, or the opportunity in detail..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-neutral-50 text-slate-900 border border-neutral-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-navy focus:bg-white transition-all font-sans resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-4 rounded bg-[#0B1A36] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#91DB2A] hover:text-[#0B1A36] transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Securing Connection...' : 'Route Inquiry'}
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Info & Guidelines */}
          <div className="lg:col-span-5 space-y-8">
            {/* Direct Contact Card */}
            <div className="bg-brand-navy text-white p-8 rounded-lg shadow-sm">
              <span className="font-mono text-[10px] text-[#91DB2A] uppercase tracking-widest block mb-4">
                DIRECT INBOX
              </span>
              <h3 className="font-serif text-xl font-bold mb-2">
                Christopher Uvwohwo
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                If you prefer encrypted corporate mail protocols or direct communication, reach out to the master inbox.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded border border-white/10 group">
                  <Mail className="text-[#91DB2A] shrink-0" size={18} />
                  <div className="flex-1 overflow-hidden">
                    <span className="block font-mono text-[9px] text-neutral-400 uppercase tracking-widest">EMAIL ADDRESS</span>
                    <span className="block text-sm font-medium truncate">christopherdaniel725@gmail.com</span>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="p-1.5 rounded hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copied ? <Check size={16} className="text-[#91DB2A]" /> : <Copy size={16} />}
                  </button>
                </div>

                <div className="flex items-center gap-4 bg-white/5 p-4 rounded border border-white/10">
                  <MapPin className="text-[#91DB2A] shrink-0" size={18} />
                  <div>
                    <span className="block font-mono text-[9px] text-neutral-400 uppercase tracking-widest">LOCATION</span>
                    <span className="block text-sm font-medium">Lagos, Nigeria</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Timeline Advice */}
            <div className="bg-white border border-neutral-200 p-8 rounded-lg">
              <h4 className="font-serif font-bold text-[#0B1A36] mb-3">
                Inquiry Guidelines
              </h4>
              <ul className="text-xs text-neutral-500 space-y-3 font-sans list-disc pl-4">
                <li>Provide clean details of existing infrastructure when booking scoping appointments.</li>
                <li>SaaS co-founding proposals must be accompanied by explicit product requirements documents (PRD) or architectural plans.</li>
                <li>Workshop requests require minimum 14 days lead time for custom material preparation.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
