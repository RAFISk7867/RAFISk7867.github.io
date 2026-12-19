import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { modalOverlayVariants, modalPanelVariants } from '../animations/motionVariants';
import { PlaceholderFrame } from './PlaceholderFrame';

export function CertificationModal({ certification, onClose }) {
  useEffect(() => {
    if (!certification) return undefined;
    window.__lenis?.stop();
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.__lenis?.start();
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certification, onClose]);

  const verifyUrl = certification?.credlyUrl || certification?.verificationUrl || '';
  const isSap = certification?.issuer?.toUpperCase() === 'SAP';

  return (
    <AnimatePresence>
      {certification && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          variants={modalOverlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center overscroll-contain bg-black/84 p-3 backdrop-blur-md sm:p-6 md:p-8"
        >
          <motion.div
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className={`glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border ${
              isSap ? 'border-champagne-300/35 shadow-[0_0_60px_-20px_rgba(139,92,246,0.45)]' : 'border-champagne-300/20'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-champagne-300/25 bg-[#09070f]/90 text-champagne-100 backdrop-blur transition hover:border-champagne-300/70 hover:bg-violet-700/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              tabIndex={-1}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="modal-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 md:p-8"
            >

            <div className="mb-4 flex flex-wrap items-center gap-2.5 pr-12">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] ${
                  isSap
                    ? 'border-champagne-300/35 bg-violet-500/15 text-champagne-100'
                    : 'border-violet-400/30 bg-purple-500/10 text-violet-200'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                {certification.issuer || 'Certification'}
                {isSap ? ' Certified' : ''}
              </span>

              {certification.domain && (
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-champagne-200">
                  {certification.domain}
                </span>
              )}
            </div>

            <h3
              id="cert-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl"
            >
              {certification.title}
            </h3>

            {/* Enlarged Official Certificate Lightbox */}
            <div className="mt-6">
              {certification.certificateImage ? (
                <div className="overflow-hidden rounded-2xl border border-champagne-200/25 bg-white p-2 shadow-2xl">
                  <img
                    src={certification.certificateImage}
                    alt={`${certification.title} official certificate`}
                    className="max-h-[60vh] w-full rounded-xl object-contain"
                  />
                </div>
              ) : (
                <PlaceholderFrame
                  label="Certificate Image Pending"
                  sublabel="Certificate image unavailable."
                  aspect="aspect-[16/10]"
                  rounded="rounded-2xl"
                />
              )}
            </div>

            {/* Verified Dates & Credential ID */}
            <div className={`mt-6 grid gap-3.5 ${certification.expiryDate ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  <Calendar className="h-3 w-3 text-champagne-300" />
                  Issued On
                </p>
                <p className="text-sm font-medium text-zinc-100">
                  {certification.issueDate || 'Pending'}
                </p>
              </div>

              {certification.expiryDate && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                  <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    <Calendar className="h-3 w-3 text-champagne-400" />
                    Expires On
                  </p>
                  <p className="text-sm font-medium text-zinc-100">{certification.expiryDate}</p>
                </div>
              )}

              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  <ShieldCheck className="h-3 w-3 text-champagne-300" />
                  {isSap ? 'Credly Badge ID' : 'Certification ID'}
                </p>
                <p className="break-all font-mono text-[11px] text-zinc-200">
                  {certification.credentialId || 'Not listed'}
                </p>
              </div>
            </div>

            {certification.details && (
              <p className="mt-5 text-sm leading-relaxed text-zinc-300">{certification.details}</p>
            )}

            {certification.skills?.length > 0 && (
              <div className="mt-5">
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Validated Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {certification.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-champagne-300/20 bg-violet-500/[0.08] px-3 py-1 text-xs text-champagne-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {verifyUrl && (
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={verifyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-primary"
                >
                  <ExternalLink className="h-4 w-4" />
                  Verify Certificate on Credly
                </a>
                <span className="break-all font-mono text-[10.5px] text-zinc-500">{verifyUrl}</span>
              </div>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
