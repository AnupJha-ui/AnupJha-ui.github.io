import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Check, Copy, ArrowUpRight, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';

interface ContactModalProps {
  isOpen: boolean;
  initialScope?: string;
  onClose: () => void;
}

const CONTACT_EMAIL = PORTFOLIO_CONFIG.profile.email;
const SCOPES = PORTFOLIO_CONFIG.contact.inquiryScopes;

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialScope = '',
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<string>(initialScope || SCOPES[0]);
  const [message, setMessage] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (initialScope) {
      setScope(initialScope);
    }
  }, [initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const mailSubject = `[Portfolio Contact] ${scope} - ${name}`;
  const mailBody = `From: ${name} (${email})\nTopic: ${scope}\n\n${message}`;
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${mailSubject}\n\n${mailBody}`
      );
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setDraftPrepared(true);
    try {
      window.location.href = mailtoHref;
    } catch {
      // Fallback handled cleanly by displaying the manual mailto link & copy button
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setDraftPrepared(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-heading"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#111316] border border-white/15 p-6 sm:p-8 md:p-10 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#7C8794]">
                  Direct Email Composition
                </div>
                <h3
                  id="contact-modal-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1"
                >
                  Connect with Anup
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="w-9 h-9 flex items-center justify-center border border-white/15 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Direct Email Bar */}
            <div className="py-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#7C8794]">
                  Email Address
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-base sm:text-lg font-medium text-[#BBCCD7] hover:text-white transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 bg-[#16191D] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {draftPrepared ? (
              <div className="py-10 space-y-6">
                <div className="w-11 h-11 border border-[#BBCCD7]/40 bg-[#BBCCD7]/10 flex items-center justify-center text-[#BBCCD7]">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-semibold text-white">
                    Email Draft Ready in Your Mail App
                  </h4>
                  <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 leading-relaxed">
                    This form does not send emails automatically through a backend
                    server. It opens a pre-filled draft in your email client addressed
                    to <span className="text-[#BBCCD7] font-normal">{CONTACT_EMAIL}</span>.
                    If your mail app did not open automatically, use the button below or
                    copy the draft text.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#D7E2EA] text-[#0C0C0C] text-xs sm:text-sm font-medium uppercase tracking-widest hover:bg-white transition-colors duration-200"
                  >
                    <span>Open Mail App</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-white/15 text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/85 hover:text-white hover:border-white/30 transition-colors duration-200 cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3 border border-white/15 text-xs sm:text-sm uppercase tracking-widest text-[#7C8794] hover:text-white hover:border-white/30 transition-colors duration-200 cursor-pointer"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-wider text-[#7C8794]">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 bg-[#0C0C0C] border border-white/15 text-sm text-[#D7E2EA] placeholder:text-[#646973] focus:outline-none focus:border-[#BBCCD7]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-wider text-[#7C8794]">
                      Your Email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#0C0C0C] border border-white/15 text-sm text-[#D7E2EA] placeholder:text-[#646973] focus:outline-none focus:border-[#BBCCD7]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-wider text-[#7C8794]">
                    Topic
                  </span>
                  <select
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0C0C0C] border border-white/15 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#BBCCD7]"
                  >
                    {SCOPES.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-wider text-[#7C8794]">
                    Message
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about an internship, entry-level role, or engineering collaboration..."
                    className="w-full px-3.5 py-2.5 bg-[#0C0C0C] border border-white/15 text-sm text-[#D7E2EA] placeholder:text-[#646973] focus:outline-none focus:border-[#BBCCD7] resize-y"
                  />
                </label>

                <p className="text-xs font-light text-[#7C8794]">
                  Submitting prepares a pre-filled draft and opens your default email
                  application to send directly to {CONTACT_EMAIL}.
                </p>

                <div className="pt-1 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 border border-white/15 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/75 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D7E2EA] text-[#0C0C0C] text-xs sm:text-sm font-medium uppercase tracking-widest hover:bg-white transition-colors duration-200 cursor-pointer"
                  >
                    <span>Compose in Mail App</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
