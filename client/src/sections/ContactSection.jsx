import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { MagneticButton } from '../components/MagneticButton';
import { portfolioApi } from '../services/api';
import { EASE_CINEMATIC } from '../animations/motionVariants';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot spam field
};

function validateClient(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.subject.trim().length < 3) errors.subject = 'Please add a brief subject.';
  if (form.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  return errors;
}

export function ContactSection({ profile, mailConfigured, staticMode = false }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', draftUrl: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!profile?.email) return;
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus({ type: 'error', message: 'Please review the highlighted fields.' });
      return;
    }

    if (staticMode) {
      if (form.website.trim()) {
        return;
      }
      const recipient = profile?.email || '';
      if (!recipient) {
        setStatus({
          type: 'error',
          message: 'Direct email address is unavailable right now. Please connect via LinkedIn or GitHub.',
          draftUrl: '',
        });
        return;
      }
      const subjectText = form.subject.trim();
      const bodyText = `Hi ${profile?.fullName || 'Shaik Rafi'},\n\n${form.message.trim()}\n\n—\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`;
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
      setErrors({});
      setStatus({
        type: 'mailto',
        message:
          `Your message draft is ready for ${recipient}. Because this site is hosted statically on GitHub Pages, sending opens your email app instead of storing messages on a server.`,
        draftUrl: mailtoUrl,
      });
      window.location.href = mailtoUrl;
      return;
    }

    setStatus({ type: 'submitting', message: '', draftUrl: '' });
    try {
      const response = await portfolioApi.submitContact(form);
      setForm(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: 'success',
        message:
          response?.message ||
          'Thank you for reaching out — your message has been received.',
      });
    } catch (err) {
      const fieldErrors = {};
      if (Array.isArray(err.details)) {
        err.details.forEach((d) => {
          if (d.field) fieldErrors[d.field] = d.message;
        });
      }
      setErrors(fieldErrors);
      setStatus({
        type: 'error',
        message:
          err.message ||
          'Could not send your message right now. Please try again shortly.',
      });
    }
  };

  const socialItems = [
    {
      label: 'Email',
      value: profile?.email || '',
      href: profile?.email ? `mailto:${profile.email}` : '',
      icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: profile?.socialLinks?.linkedin
        ? profile.socialLinks.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
        : '',
      href: profile?.socialLinks?.linkedin || '',
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      value: profile?.socialLinks?.github
        ? profile.socialLinks.github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
        : '',
      href: profile?.socialLinks?.github || '',
      icon: Github,
    },
  ].filter((item) => item.href);

  return (
    <SectionShell
      id="contact"
      indexLabel="08"
      eyebrow="Get In Touch"
      title="Let's Build Something Intelligent"
      description="Reach out for AI engineering collaborations, full-stack software development, or SAP Cloud opportunities."
      className="pb-28 md:pb-32"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left contact details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.68, ease: EASE_CINEMATIC }}
          className="flex flex-col justify-between gap-6 lg:col-span-5"
        >
          <div className="space-y-3.5">
            {socialItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  whileHover={item.href ? { y: -2, transition: { duration: 0.2 } } : undefined}
                  className="glass-panel glass-panel-hover flex items-center justify-between gap-4 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-300 transition group-hover:border-violet-400/40 group-hover:text-champagne-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        {item.label}
                      </p>
                      <p className="break-all text-sm text-zinc-200">{item.value}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.label === 'Email' && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition hover:border-champagne-400/50 hover:text-champagne-200"
                      >
                        {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    )}
                    {item.href && (
                      <ExternalLink className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-champagne-300" />
                    )}
                  </div>
                </motion.div>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? undefined : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noreferrer noopener'}
                  className="group block"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Curriculum Vitae
            </p>
            <p className="mt-1.5 text-sm text-zinc-300">
              Download the latest resume PDF for full technical details.
            </p>
            {profile?.resumeUrl ? (
              <div className="mt-4 flex gap-2.5">
                <MagneticButton
                  href={profile.resumeUrl}
                  download="Shaik-Rafi-Resume.pdf"
                  ariaLabel="Download Shaik Rafi Resume PDF"
                  className="btn-ghost flex-1 justify-center"
                >
                  <Download className="h-4 w-4 text-champagne-300" />
                  Download Resume
                </MagneticButton>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost px-4"
                >
                  View
                </a>
              </div>
            ) : null}
          </div>
        </motion.div>

        {/* Right real contact form */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, delay: 0.08, ease: EASE_CINEMATIC }}
          className="lg:col-span-7"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-[2.2rem] opacity-55 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 20% 20%, rgba(139,92,246,0.22), transparent 55%), radial-gradient(circle at 85% 85%, rgba(212,175,55,0.18), transparent 55%)',
              }}
            />
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel relative rounded-3xl border border-white/12 p-6 md:p-8"
            >
            {/* Hidden honeypot input for spam protection */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-violet-400/70 focus:outline-none"
                />
                {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-violet-400/70 focus:outline-none"
                />
                {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project collaboration, opportunity, or inquiry"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-violet-400/70 focus:outline-none"
              />
              {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Share details about your project or message..."
                className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-zinc-600 transition focus:border-violet-400/70 focus:outline-none"
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
            </div>

            {status.type === 'mailto' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex flex-col gap-2.5 rounded-xl border border-champagne-400/35 bg-champagne-400/10 px-4 py-3 text-xs text-champagne-100"
              >
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne-300" />
                  <span>{status.message}</span>
                </div>
                {status.draftUrl && (
                  <div className="pl-6">
                    <a
                      href={status.draftUrl}
                      className="inline-flex items-center gap-1.5 rounded-full border border-champagne-300/40 bg-black/30 px-3 py-1 font-mono text-[11px] text-champagne-200 transition hover:border-champagne-200 hover:bg-champagne-400/15"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Open Email Draft
                    </a>
                  </div>
                )}
              </motion.div>
            )}

            {status.type === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{status.message}</span>
              </motion.div>
            )}

            {status.type === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{status.message}</span>
              </motion.div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[10px] text-zinc-500">
                {staticMode
                  ? 'Opens your email client · Direct delivery'
                  : mailConfigured
                    ? 'Direct message · Instant email notification enabled'
                    : 'Direct inquiry · All fields required'}
              </p>

              <MagneticButton
                type="submit"
                disabled={status.type === 'submitting'}
                className="btn-primary disabled:opacity-60"
              >
                {status.type === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : staticMode ? (
                  <>
                    Send via Email
                    <Mail className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </MagneticButton>
            </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Whisper-minimal colophon line — no bloated footer */}
      <div className="mt-20 border-t border-white/[0.06] pt-6 text-center font-mono text-[11px] tracking-[0.14em] text-zinc-600">
        © {new Date().getFullYear()} {profile?.fullName || 'Shaik Rafi'}
      </div>
    </SectionShell>
  );
}
