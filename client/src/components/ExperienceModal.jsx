import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { modalOverlayVariants, modalPanelVariants } from '../animations/motionVariants';

export function ExperienceGalleryModal({ item, onClose }) {
  const [idx, setIdx] = useState(0);
  const images = item
    ? [
        ...(item.certificateImage ? [item.certificateImage] : []),
        ...(Array.isArray(item.images) ? item.images : []),
      ].filter(Boolean)
    : [];

  useEffect(() => {
    setIdx(0);
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;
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
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && images.length > 0 && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate and media preview"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          variants={modalOverlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center overscroll-contain bg-black/85 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-champagne-300/25"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-champagne-300/25 bg-[#09070f]/90 text-champagne-100 backdrop-blur transition hover:border-champagne-300/70"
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
              className="modal-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:p-7"
            >

            <div className="mb-4 pr-12">
              <p className="font-display text-lg font-semibold text-white md:text-xl">
                {item.role || item.title || item.company}
              </p>
              {item.company && (
                <p className="text-xs text-champagne-300/90">{item.company}</p>
              )}
              {item.certificateId && (
                <p className="mt-1 font-mono text-[11px] text-zinc-400">
                  Certificate ID: <span className="text-champagne-100">{item.certificateId}</span>
                </p>
              )}
            </div>

            <div
              className={`relative flex justify-center overflow-hidden rounded-2xl border border-white/10 ${
                item.variant === 'photo' ? 'bg-black/80 p-1' : 'bg-white p-2'
              }`}
            >
              <img
                src={images[idx]}
                alt={`${item.role || item.company || item.title} preview ${idx + 1}`}
                className="max-h-[70vh] w-full rounded-xl object-contain"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setIdx((p) => (p - 1 + images.length) % images.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur transition hover:bg-violet-600/70"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIdx((p) => (p + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur transition hover:bg-violet-600/70"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur">
                    {idx + 1} / {images.length}
                  </span>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex justify-center gap-2 overflow-x-auto pb-1">
                {images.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                      i === idx
                        ? 'border-violet-400 opacity-100'
                        : 'border-white/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
