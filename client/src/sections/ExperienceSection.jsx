import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Maximize2, ShieldCheck } from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { TiltCard } from '../components/TiltCard';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { gsap } from '../animations/gsapConfig';
import { EASE_CINEMATIC } from '../animations/motionVariants';

export function ExperienceSection({ experiences = [], loading, onOpenGallery }) {
  const lineRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!lineRef.current || !wrapRef.current || !experiences.length) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.5,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [experiences.length]);

  return (
    <SectionShell
      id="experience"
      indexLabel="05"
      eyebrow="Practical Experience"
      title="Internships & Experience"
      description="Hands-on internships in Full Stack Development (MERN) and AWS Cloud Computing backed by official program certificates."
    >
      {loading ? (
        <div className="glass-panel h-60 animate-pulse rounded-3xl" />
      ) : experiences.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-zinc-400">
          Experience details are currently unavailable. Please check back shortly.
        </div>
      ) : (
        <div ref={wrapRef} className="relative pl-8 md:pl-12">
          {/* Animated Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-white/10 md:left-4"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top center' }}
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-violet-500 via-violet-500 to-champagne-400 md:left-4"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => {
              const mediaCount =
                (exp.images?.length || 0) + (exp.certificateImage ? 1 : 0);

              return (
                <motion.div
                  key={exp._id || `${exp.company}-${idx}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_CINEMATIC }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span className="absolute -left-[29px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-violet-400 bg-[#050507] shadow-[0_0_16px_rgba(139,92,246,0.75)] md:-left-[39px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-champagne-300" />
                  </span>

                  <TiltCard
                    maxTilt={3.2}
                    className="glass-panel glass-panel-hover border border-white/10 p-6 transition-all duration-500 hover:border-champagne-300/40 hover:shadow-[0_24px_65px_-20px_rgba(147,51,234,0.28)] md:p-8"
                  >
                    <div className="grid items-start gap-7 lg:grid-cols-12">
                      {/* Left Experience Details */}
                      <div className="lg:col-span-7 xl:col-span-8">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-violet-200">
                            <Briefcase className="h-3 w-3" />
                            {exp.type || 'Internship'}
                          </span>
                          {exp.domain && (
                            <span className="rounded-full border border-champagne-300/25 bg-violet-500/10 px-3 py-1 font-mono text-[10px] text-champagne-100">
                              {exp.domain}
                            </span>
                          )}
                          {exp.duration && (
                            <span className="font-mono text-xs text-zinc-400">
                              {exp.duration}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3.5 font-display text-2xl font-semibold text-white">
                          {exp.role || exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-champagne-300/90">
                          {exp.company}
                        </p>

                        {exp.program && (
                          <p className="mt-1 text-xs text-zinc-400">{exp.program}</p>
                        )}

                        {exp.description && (
                          <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-[15px]">
                            {exp.description}
                          </p>
                        )}

                        {/* Official Credential Metadata */}
                        {(exp.completionDate || exp.issuedBy || exp.certificateId || exp.studentId || exp.grade) && (
                          <div className="mt-5 grid gap-2.5 rounded-2xl border border-white/[0.08] bg-black/25 p-4 text-xs sm:grid-cols-2">
                            {exp.completionDate && (
                              <div className="flex items-start gap-2">
                                <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-300" />
                                <div>
                                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                                    Completion / Period
                                  </p>
                                  <p className="text-zinc-200">{exp.completionDate}</p>
                                </div>
                              </div>
                            )}

                            {exp.grade && (
                              <div className="flex items-start gap-2">
                                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-300" />
                                <div>
                                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                                    Grade
                                  </p>
                                  <p className="text-zinc-200">{exp.grade}</p>
                                </div>
                              </div>
                            )}

                            {exp.issuedBy && (
                              <div className="sm:col-span-2">
                                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                                  Issued By
                                </p>
                                <p className="mt-0.5 text-zinc-300">{exp.issuedBy}</p>
                              </div>
                            )}

                            {exp.certificateId && (
                              <div className="sm:col-span-2">
                                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                                  Certificate ID
                                </p>
                                <p className="mt-0.5 break-all font-mono text-[11px] text-champagne-100">
                                  {exp.certificateId}
                                </p>
                              </div>
                            )}

                            {exp.studentId && (
                              <div className="sm:col-span-2">
                                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500">
                                  Student ID
                                </p>
                                <p className="mt-0.5 break-all font-mono text-[11px] text-zinc-300">
                                  {exp.studentId}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {exp.responsibilities?.length > 0 && (
                          <ul className="mt-4 space-y-1.5 text-sm text-zinc-400">
                            {exp.responsibilities.map((item, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {exp.technologies?.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right Certificate Preview Card */}
                      <div className="flex flex-col gap-3 lg:col-span-5 xl:col-span-4">
                        {mediaCount > 0 ? (
                          <>
                            <button
                              type="button"
                              onClick={() => onOpenGallery?.(exp)}
                              className="group relative w-full overflow-hidden rounded-2xl border border-champagne-200/25 bg-white p-2 shadow-inner text-left transition hover:border-champagne-200/60"
                            >
                              <img
                                src={exp.certificateImage || exp.images?.[0]}
                                alt={`${exp.role || exp.company} official certificate`}
                                loading="lazy"
                                className="max-h-72 w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/75 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenGallery?.(exp)}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-champagne-300/35 bg-violet-500/15 px-4 py-2 text-xs font-medium text-champagne-100 transition hover:border-champagne-200/70 hover:bg-champagne-400/25 hover:text-white"
                            >
                              <Maximize2 className="h-3.5 w-3.5" />
                              View Certificate
                            </button>
                          </>
                        ) : (
                          <PlaceholderFrame
                            label="Certificate"
                            sublabel="Preview unavailable."
                            aspect="aspect-[4/3]"
                            rounded="rounded-2xl"
                          />
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </SectionShell>
  );
}
