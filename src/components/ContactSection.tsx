import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  Clock, 
  CheckCircle2
} from 'lucide-react';
import { akashProfile } from '../data/portfolioData';

interface ContactSectionProps {
  onCopyEmail: () => void;
  hasCopiedEmail: boolean;
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCopyEmail,
  hasCopiedEmail,
  onShowToast
}) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    purpose: 'Full-Time Engineering Role',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      onShowToast('Please fill out all required fields.', 'info');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onShowToast('Message prepared! Direct email ready to send.', 'success');
    }, 600);
  };

  const handleOpenMailClient = () => {
    const subject = encodeURIComponent(`[Portfolio] ${formState.purpose} from ${formState.name}`);
    const body = encodeURIComponent(
      `Hi Akash,\n\nMy name is ${formState.name} (${formState.email}).\n\n${formState.message}\n\nBest regards,\n${formState.name}`
    );
    window.location.href = `mailto:${akashProfile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 relative bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bold Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#222222]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#4ADE80] font-semibold mb-2 block">
              [ 05 / COMMUNICATION ]
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F5F5F5] tracking-tighter uppercase">
              GET IN TOUCH
            </h2>
          </div>
          <p className="text-[#888888] text-sm md:text-base max-w-md mt-4 md:mt-0 font-normal">
            Open for full-time software engineering roles, high-impact projects, or developer discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact & Availability Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Primary Email Card */}
            <div className="p-8 rounded-xl bg-[#0E0E0E] border border-[#262626] shadow-xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 bg-[#161616] text-[#4ADE80] border border-[#262626]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#4ADE80] uppercase tracking-widest block">
                    DIRECT INBOX
                  </span>
                  <h3 className="text-xl font-black text-[#F5F5F5] uppercase tracking-tight">EMAIL AKASH</h3>
                </div>
              </div>

              <p className="text-xs text-[#888888] mb-5 leading-relaxed">
                The fastest way to reach me directly for engineering opportunities, interviews, or project discussions:
              </p>

              {/* Email Display Box with Copy Action */}
              <div className="p-4 bg-[#141414] border border-[#262626] flex items-center justify-between gap-2 mb-5">
                <span className="font-mono text-xs text-[#F5F5F5] font-bold select-all truncate">
                  {akashProfile.email}
                </span>
                <button
                  id="contact-copy-email-btn"
                  onClick={onCopyEmail}
                  className="p-2 rounded-full bg-[#202020] hover:bg-[#F5F5F5] text-[#888888] hover:text-[#0A0A0A] transition-colors shrink-0"
                  title="Copy Email"
                >
                  {hasCopiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Direct mailto button */}
              <a
                href={`mailto:${akashProfile.email}?subject=Software%20Developer%20Inquiry`}
                id="direct-mailto-link"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-widest transition-all"
              >
                <Mail className="w-4 h-4 text-[#0A0A0A]" />
                <span>OPEN IN MAIL CLIENT</span>
              </a>
            </div>

            {/* Availability & Snapshot Card */}
            <div className="p-7 rounded-xl bg-[#0E0E0E] border border-[#262626] space-y-4">
              <h4 className="text-xs font-black text-[#F5F5F5] uppercase tracking-wider flex items-center gap-2 font-mono">
                <Clock className="w-4 h-4 text-[#4ADE80]" />
                WORKING STATUS & SPEED
              </h4>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between p-3 bg-[#141414] border border-[#262626]">
                  <span className="text-[#888888] uppercase tracking-wider">Response Time:</span>
                  <span className="text-[#4ADE80] font-bold">&lt; 24 Hours</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#141414] border border-[#262626]">
                  <span className="text-[#888888] uppercase tracking-wider">Work Model:</span>
                  <span className="text-[#F5F5F5] font-bold">Remote / Hybrid</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#141414] border border-[#262626]">
                  <span className="text-[#888888] uppercase tracking-wider">Notice Period:</span>
                  <span className="text-[#4ADE80] font-bold">Immediate</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-xl bg-[#0E0E0E] border border-[#262626]">
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-black text-[#F5F5F5] uppercase tracking-tight">SEND A DIRECT MESSAGE</h3>
                    <p className="text-xs text-[#888888] mt-1 font-normal">
                      Have a role or question? Fill out the form and reach out instantly.
                    </p>
                  </div>

                  {/* Name & Email inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#888888] mb-2" htmlFor="contact-name">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 bg-[#141414] border border-[#262626] rounded-none text-xs text-[#F5F5F5] placeholder-[#555555] focus:outline-none focus:border-[#4ADE80] transition-colors font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#888888] mb-2" htmlFor="contact-email">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 bg-[#141414] border border-[#262626] rounded-none text-xs text-[#F5F5F5] placeholder-[#555555] focus:outline-none focus:border-[#4ADE80] transition-colors font-mono"
                      />
                    </div>
                  </div>

                  {/* Inquiry Purpose */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#888888] mb-2">
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-purpose"
                      value={formState.purpose}
                      onChange={(e) => setFormState({ ...formState, purpose: e.target.value })}
                      className="w-full px-4 py-3 bg-[#141414] border border-[#262626] rounded-none text-xs text-[#F5F5F5] focus:outline-none focus:border-[#4ADE80] transition-colors font-mono"
                    >
                      <option value="Full-Time Engineering Role">Full-Time Software Engineering Role</option>
                      <option value="Contract / Freelance Project">Contract / Freelance Project</option>
                      <option value="Technical Collaboration">Technical Collaboration / Open Source</option>
                      <option value="Quick Networking & Tech Chat">Quick Networking & Tech Chat</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#888888] mb-2" htmlFor="contact-message">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi Akash, we came across your 3 years of software development experience and would love to connect regarding..."
                      className="w-full px-4 py-3 bg-[#141414] border border-[#262626] rounded-none text-xs text-[#F5F5F5] placeholder-[#555555] focus:outline-none focus:border-[#4ADE80] transition-colors resize-none leading-relaxed font-mono"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="submit-contact-form-btn"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 text-[#0A0A0A]" />
                    <span>{isSubmitting ? 'PREPARING...' : 'SEND MESSAGE TO AKASH'}</span>
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center space-y-6 animate-in fade-in duration-300">
                  <div className="w-14 h-14 bg-[#162719] text-[#4ADE80] flex items-center justify-center mx-auto border border-[#23582D]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-[#F5F5F5] uppercase tracking-tight">THANK YOU, {formState.name}!</h4>
                    <p className="text-xs text-[#888888] max-w-md mx-auto mt-2 leading-relaxed font-normal">
                      Your message has been composed. Click below to launch your email client pre-populated with your details to send straight to <strong className="text-[#F5F5F5]">{akashProfile.email}</strong>.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleOpenMailClient}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#F5F5F5] hover:bg-[#4ADE80] text-[#0A0A0A] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Launch Mail Client Now</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormState({ name: '', email: '', purpose: 'Full-Time Engineering Role', message: '' });
                      }}
                      className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#181818] hover:bg-[#262626] text-[#CCCCCC] text-xs font-mono uppercase tracking-wider border border-[#262626] transition-all"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
