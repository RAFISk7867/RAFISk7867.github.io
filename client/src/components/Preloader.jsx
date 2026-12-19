import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_CINEMATIC } from '../animations/motionVariants';

const INTRO_SESSION_KEY = 'rafi_portfolio_intro_seen';

export function Preloader({ reducedMotion, onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (reducedMotion) return false;
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in private browsing
    }
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const timer = setTimeout(dismiss, 2050);
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, dismiss, onComplete]);

  const letters = 'SHAIK RAFI'.split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.65, ease: EASE_CINEMATIC },
          }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#050408]"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial gold/violet glow behind monogram */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [0.2, 1.15, 1], opacity: [0, 0.9, 0.65] }}
            transition={{ duration: 1.1, ease: EASE_CINEMATIC }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full blur-[95px]"
            style={{
              background:
                'radial-gradient(circle, rgba(232,200,122,0.34) 0%, rgba(124,58,237,0.28) 52%, transparent 74%)',
            }}
          />

          <div className="relative flex flex-col items-center gap-7">
            {/* Expanding golden particle -> Monogram ring -> "SR" */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              {/* Initial expanding champagne particle */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.25, opacity: 1 }}
                animate={{ scale: [0.25, 1.35, 3.2], opacity: [1, 0.85, 0] }}
                transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
                className="absolute h-4 w-4 rounded-full bg-champagne-200 shadow-[0_0_28px_rgba(243,225,166,0.95)]"
              />

              {/* Outer rotating champagne halo ring */}
              <motion.div
                initial={{ scale: 0.4, opacity: 0, rotate: -90 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EASE_CINEMATIC }}
                className="conic-ring-gold absolute inset-0 rounded-[1.45rem] p-[1.5px] shadow-[0_0_40px_-8px_rgba(212,175,55,0.65)]"
              >
                <div className="flex h-full w-full items-center justify-center rounded-[1.35rem] bg-[#08060e]">
                  <motion.span
                    initial={{ scale: 0.55, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.58, delay: 0.28, ease: EASE_CINEMATIC }}
                    className="font-display text-2xl font-bold tracking-tight text-gradient-gold"
                  >
                    SR
                  </motion.span>
                </div>
              </motion.div>
            </div>

            {/* Staggered "SHAIK RAFI" reveal with subtle gold light sweep */}
            <div className="relative overflow-hidden px-4 py-1">
              <div className="flex items-center justify-center gap-[0.18em]">
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.56,
                      delay: 0.42 + idx * 0.045,
                      ease: EASE_CINEMATIC,
                    }}
                    className="font-display text-sm font-medium tracking-[0.2em] text-champagne-100 sm:text-base"
                  >
                    {char === ' ' ? '\u00A0\u00A0' : char}
                  </motion.span>
                ))}
              </div>
              {/* Gold light sweep across name */}
              <motion.span
                aria-hidden="true"
                initial={{ x: '-120%', opacity: 0 }}
                animate={{ x: '135%', opacity: [0, 0.95, 0] }}
                transition={{ duration: 0.95, delay: 0.85, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-champagne-200/45 to-transparent"
              />
            </div>

            {/* Hairline champagne-violet progress beam */}
            <div className="h-[1px] w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.55, delay: 0.25, ease: EASE_CINEMATIC }}
                className="h-full w-full bg-gradient-to-r from-violet-500 via-purple-400 to-champagne-300 shadow-[0_0_12px_rgba(232,200,122,0.85)]"
              />
            </div>
          </div>

          {/* Unobtrusive Skip button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="absolute bottom-8 right-8 rounded-full border border-champagne-300/25 bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-champagne-200/80 transition hover:border-champagne-300/60 hover:text-white"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
