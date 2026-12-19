import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Github,
  Globe2,
  Layers,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  X,
} from 'lucide-react';
import { modalOverlayVariants, modalPanelVariants } from '../animations/motionVariants';
import { PlaceholderFrame } from './PlaceholderFrame';

export function ProjectModal({ project, onClose }) {
  const [activeImg, setActiveImg] = useState(0);

  const images = project
    ? [
        ...(project.coverImage ? [project.coverImage] : []),
        ...(Array.isArray(project.screenshots) ? project.screenshots : []),
        ...(Array.isArray(project.additionalImages) ? project.additionalImages : []),
      ].filter(Boolean)
    : [];

  useEffect(() => {
    setActiveImg(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return undefined;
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
  }, [project, onClose]);

  const hasLinks = Boolean(project?.githubUrl || project?.liveDemoUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          variants={modalOverlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center overscroll-contain bg-black/84 p-3 backdrop-blur-md sm:p-5 md:p-8"
        >
          <motion.div
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-champagne-300/20 shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_60px_-24px_rgba(139,92,246,0.45)]"
          >
            {/* Pinned Close Control */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-champagne-300/25 bg-[#09070f]/90 text-champagne-100 backdrop-blur transition hover:border-champagne-300/70 hover:bg-violet-700/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Dedicated Native Scroll Viewport */}
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              tabIndex={-1}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="modal-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 md:p-10"
            >

            {/* Header Tags */}
            <div className="mb-4 flex flex-wrap items-center gap-2 pr-12">
              {(project.tags?.length > 0 ? project.tags : [project.category || 'Project']).map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-violet-200"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              {project.title}
            </h3>

            {project.subtitle && (
              <p className="mt-1.5 font-display text-base font-medium text-champagne-300/90 md:text-lg">
                {project.subtitle}
              </p>
            )}

            {project.tagline && (
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-violet-300/85">
                {project.tagline}
              </p>
            )}

            {hasLinks && (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-primary py-2.5 text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost py-2.5 text-xs"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                )}
              </div>
            )}

            {/* Cover / Gallery */}
            <div className="mt-6">
              {images.length > 0 ? (
                <div className="space-y-3">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-graphite-950">
                    <img
                      src={images[activeImg]}
                      alt={`${project.title} visual ${activeImg + 1}`}
                      className="h-full w-full object-cover"
                    />
                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImg((prev) => (prev - 1 + images.length) % images.length)
                          }
                          aria-label="Previous image"
                          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur transition hover:bg-violet-600/60"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveImg((prev) => (prev + 1) % images.length)}
                          aria-label="Next image"
                          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur transition hover:bg-violet-600/60"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {images.map((src, idx) => (
                        <button
                          key={`${src}-${idx}`}
                          type="button"
                          onClick={() => setActiveImg(idx)}
                          className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                            idx === activeImg
                              ? 'border-violet-400 opacity-100'
                              : 'border-white/10 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <img src={src} alt="" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <PlaceholderFrame
                  label={project.title}
                  sublabel="Screenshots will be shared here."
                  aspect="aspect-[16/8]"
                  rounded="rounded-2xl"
                />
              )}
            </div>

            {/* Healthcare / Safety Disclaimer when present */}
            {project.disclaimer && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/[0.07] p-4 text-xs leading-relaxed text-amber-100 sm:text-sm">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200">
                    Medical Information Disclaimer
                  </span>
                  <p className="mt-1 text-amber-100/90">{project.disclaimer}</p>
                </div>
              </div>
            )}

            {/* Case Study Sections */}
            <div className="mt-7 space-y-7">
              {/* Overview */}
              {project.shortDescription && (
                <div>
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    Project Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.shortDescription}
                  </p>
                </div>
              )}

              {/* Problem & Solution */}
              {(project.problemStatement || project.solution) && (
                <div className="grid gap-4 md:grid-cols-2">
                  {project.problemStatement && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                      <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                        <Layers className="h-3.5 w-3.5" />
                        Problem Statement
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {project.problemStatement}
                      </p>
                    </div>
                  )}

                  {project.solution && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                      <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-champagne-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Proposed Solution
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-400">{project.solution}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Objective */}
              {project.objective && (
                <div className="rounded-2xl border border-violet-400/20 bg-purple-500/[0.04] p-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                    <Target className="h-3.5 w-3.5" />
                    Project Objective
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{project.objective}</p>
                </div>
              )}

              {/* Key Features (detailed module cards or clean list) */}
              {project.featureDetails?.length > 0 ? (
                <div>
                  <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    Key Features &amp; Modules
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.featureDetails.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                      >
                        <p className="font-display text-sm font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                project.features?.length > 0 && (
                  <div>
                    <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      Key Features
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {project.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-zinc-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}

              {/* System Architecture */}
              {project.architecture && (
                <div className="rounded-2xl border border-purple-400/20 bg-purple-500/[0.04] p-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-purple-300">
                    <Network className="h-3.5 w-3.5" />
                    System Architecture
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{project.architecture}</p>
                </div>
              )}

              {/* AI & Technical Approach */}
              {(project.technicalApproach || project.researchModels?.length > 0) && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                    <Cpu className="h-3.5 w-3.5" />
                    {project.technicalApproachLabel || 'AI & Technical Approach'}
                  </div>
                  {project.technicalApproach && (
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {project.technicalApproach}
                    </p>
                  )}
                  {project.researchModels?.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Model Architectures:
                      </span>
                      {project.researchModels.map((model) => (
                        <span
                          key={model}
                          className="rounded-full border border-champagne-400/25 bg-champagne-400/10 px-3 py-1 font-mono text-[11px] text-champagne-200"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Multilingual Capabilities */}
              {project.multilingualInfo && (
                <div className="rounded-2xl border border-champagne-400/20 bg-champagne-400/[0.04] p-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-champagne-300">
                    <Globe2 className="h-3.5 w-3.5" />
                    Multilingual Capabilities
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{project.multilingualInfo}</p>
                </div>
              )}

              {/* Workflow */}
              {project.workflow?.length > 0 && (
                <div>
                  <div className="mb-3.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    <Workflow className="h-3.5 w-3.5 text-violet-300" />
                    System Workflow
                  </div>
                  <ol className="space-y-2.5">
                    {project.workflow.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-zinc-300"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-violet-400/35 bg-violet-500/15 font-mono text-[10px] font-medium text-violet-200">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Technology Stack (grouped or flat) */}
              {project.techGroups?.length > 0 ? (
                <div>
                  <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    Technology Stack
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {project.techGroups.map((grp) => (
                      <div
                        key={grp.group}
                        className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                      >
                        <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                          {grp.group}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {grp.items.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                project.technologies?.length > 0 && (
                  <div>
                    <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              )}

              {/* Authentication, Security & Data Management */}
              {project.securityInfo && (
                <div className="rounded-2xl border border-champagne-300/20 bg-champagne-400/[0.04] p-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-champagne-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Authentication, Security &amp; Data Management
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">{project.securityInfo}</p>
                </div>
              )}

              {/* Honest Evaluation / Status Note */}
              {project.resultsNote && (
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-xs leading-relaxed text-zinc-400">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
                    Evaluation Status:{' '}
                  </span>
                  {project.resultsNote}
                </div>
              )}

              {/* Future Enhancements */}
              {project.futureEnhancements?.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    <Rocket className="h-3.5 w-3.5 text-champagne-300" />
                    Future Enhancements
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.futureEnhancements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* External links — shown ONLY when real URLs exist */}
              {hasLinks && (
                <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn-ghost"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn-primary"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
