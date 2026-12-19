import { motion } from 'framer-motion';
import { EASE_CINEMATIC } from '../animations/motionVariants';

export function SectionShell({ id, indexLabel, eyebrow, title, description, children, className = '' }) {
  return (
    <section
      id={id}
      style={{ perspective: '1400px' }}
      className={`relative z-10 scroll-mt-12 px-5 py-24 md:px-10 md:py-32 lg:px-16 ${className}`}
    >
      {/* Subtle luminous transition horizon between sections */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
        className="pointer-events-none mx-auto mb-16 h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-violet-400/25 to-transparent"
      />

      <div className="mx-auto w-full max-w-6xl">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.97, rotateX: 8, transformPerspective: 1100 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, transformPerspective: 1100 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.78, ease: EASE_CINEMATIC }}
            className="mb-14 max-w-3xl md:mb-16"
          >
            <div className="mb-4 flex items-center gap-3">
              {indexLabel && (
                <span className="badge-glow-violet rounded-full border border-violet-400/35 bg-violet-500/12 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.2em] text-violet-200">
                  {indexLabel}
                </span>
              )}
              <span className="h-px w-10 bg-gradient-to-r from-violet-400/80 via-champagne-300/60 to-transparent" />
              {eyebrow && (
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-champagne-200/85">
                  {eyebrow}
                </span>
              )}
            </div>
            {title && (
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">
                {description}
              </p>
            )}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.72, delay: 0.06, ease: EASE_CINEMATIC }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
