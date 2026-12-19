import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { EASE_CINEMATIC } from '../animations/motionVariants';

export function EducationSection({ education = [], loading }) {
  return (
    <SectionShell
      id="education"
      indexLabel="07"
      eyebrow="Academic Foundation"
      title="Education"
      description="Academic qualifications, branch specialization, workshops, and highlights."
    >
      {loading ? (
        <div className="glass-panel h-40 animate-pulse rounded-3xl" />
      ) : education.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-zinc-400">
          Education details are currently unavailable. Please check back shortly.
        </div>
      ) : (
        <div className="relative space-y-6 pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-purple-500/60 via-violet-500/40 to-transparent md:left-4"
          />

          {education.map((edu, idx) => (
            <motion.div
              key={edu._id || `${edu.institution}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_CINEMATIC }}
              className="relative"
            >
              <span className="absolute -left-[29px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-violet-400 bg-[#050507] md:-left-[39px]">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.degree || 'Degree'}
                    {edu.branch ? ` — ${edu.branch}` : ''}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {edu.graduationYear || 'Year pending'}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                  {edu.institution}
                </h3>

                {edu.academicInfo && (
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{edu.academicInfo}</p>
                )}

                {(edu.workshops?.length > 0 || edu.achievements?.length > 0) && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {edu.workshops?.length > 0 && (
                      <div>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                          Workshops
                        </p>
                        <ul className="space-y-1 text-sm text-zinc-300">
                          {edu.workshops.map((w, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-400" />
                              <span>{w}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {edu.achievements?.length > 0 && (
                      <div>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                          Academic Highlights
                        </p>
                        <ul className="space-y-1 text-sm text-zinc-300">
                          {edu.achievements.map((a, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </SectionShell>
  );
}
