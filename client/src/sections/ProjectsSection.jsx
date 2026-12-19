import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { TiltCard } from '../components/TiltCard';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { EASE_CINEMATIC } from '../animations/motionVariants';

const CARD_AURAS = {
  'jananetra-ai':
    'hover:border-champagne-300/50 hover:shadow-[0_28px_70px_-16px_rgba(212,175,55,0.32),0_0_36px_-12px_rgba(139,92,246,0.28)]',
  'saathi-ai-hub':
    'hover:border-purple-400/50 hover:shadow-[0_28px_70px_-16px_rgba(168,85,247,0.36),0_0_36px_-12px_rgba(212,175,55,0.24)]',
  'vidyodaya-ai':
    'hover:border-violet-400/55 hover:shadow-[0_28px_70px_-16px_rgba(139,92,246,0.45),0_0_36px_-12px_rgba(232,200,122,0.28)]',
};

export function ProjectsSection({ projects = [], loading, onSelectProject }) {
  return (
    <SectionShell
      id="projects"
      indexLabel="03"
      eyebrow="Selected Work"
      title="Featured Projects"
      description="Intelligent systems combining computer vision, generative AI, and full-stack software engineering. Select any project to explore its full architecture, workflow, and features."
    >
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-panel h-[440px] animate-pulse rounded-3xl p-5" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-zinc-400">
          Projects are currently unavailable. Please check back shortly.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.div
              key={project._id || project.slug}
              initial={{ opacity: 0, y: 34, rotateX: 6, transformPerspective: 1100 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1100 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.72, delay: idx * 0.11, ease: EASE_CINEMATIC }}
              className="project-border-glow h-full"
            >
              <TiltCard
                maxTilt={6}
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject?.(project)}
                className={`glass-panel sheen-surface relative z-10 group flex h-full cursor-pointer flex-col p-4 transition-all duration-500 md:p-5 ${
                  CARD_AURAS[project.slug] ||
                  'glass-panel-hover hover:shadow-[0_24px_65px_-18px_rgba(124,58,237,0.42)]'
                }`}
              >
                {/* Cinematic Cover Image */}
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#090b12]">
                  {project.coverImage ? (
                    <>
                      <img
                        src={project.coverImage}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/75 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60"
                      />
                      {!project.coverIsTemporary && project.liveDemoUrl && (
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-black/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-200 backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Live App
                        </span>
                      )}
                    </>
                  ) : (
                    <PlaceholderFrame
                      label={project.title}
                      sublabel="Visual preview unavailable"
                      aspect="aspect-video"
                      rounded="rounded-xl"
                    />
                  )}

                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-zinc-200 backdrop-blur transition-all duration-300 group-hover:border-champagne-300/60 group-hover:bg-violet-700/85 group-hover:text-champagne-100">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Card Copy */}
                <div className="mt-5 flex flex-1 flex-col">
                  {/* Tags */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(project.tags?.length > 0 ? project.tags : [project.category]).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-violet-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-champagne-200">
                    {project.title}
                  </h3>

                  {project.subtitle && (
                    <p className="mt-1 text-xs font-medium text-zinc-400 line-clamp-1">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400 line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {project.technologies?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.1] bg-white/[0.035] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-champagne-300/55 hover:bg-champagne-400/12 hover:text-champagne-100 hover:shadow-[0_0_12px_-2px_rgba(232,200,122,0.42)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="rounded-full px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
                    <span className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-champagne-300/35 bg-gradient-to-r from-violet-700/28 to-champagne-500/18 px-3.5 py-1.5 font-medium text-white transition-all duration-300 group-hover:border-champagne-300/65 group-hover:from-violet-700/48 group-hover:to-champagne-400/34 group-hover:shadow-[0_0_18px_-4px_rgba(232,200,122,0.52)]">
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    {(project.githubUrl || project.liveDemoUrl) && (
                      <div className="flex items-center gap-2.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} GitHub`}
                            className="text-zinc-400 transition hover:text-white"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.title} live demo`}
                            className="text-zinc-400 transition hover:text-champagne-200"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      )}
    </SectionShell>
  );
}
