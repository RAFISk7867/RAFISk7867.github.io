import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionShell } from '../components/SectionShell';
import { TiltCard } from '../components/TiltCard';
import { TechIcon } from '../components/TechIcon';
import { EASE_CINEMATIC } from '../animations/motionVariants';

const CATEGORY_DOT = {
  'Programming Languages': 'bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.9)]',
  Frontend: 'bg-champagne-300 shadow-[0_0_10px_rgba(232,200,122,0.9)]',
  Backend: 'bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.9)]',
  Database: 'bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.85)]',
  'AI & Data Science': 'bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.9)]',
  SAP: 'bg-champagne-400 shadow-[0_0_10px_rgba(212,175,55,0.95)]',
  Tools: 'bg-violet-300 shadow-[0_0_10px_rgba(196,181,253,0.9)]',
};

export function SkillsSection({ skillsGrouped = [], skills = [], loading }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...skillsGrouped.map((group) => group.category)],
    [skillsGrouped]
  );

  const visibleGroups = useMemo(() => {
    if (selectedCategory === 'All') return skillsGrouped;
    return skillsGrouped.filter((g) => g.category === selectedCategory);
  }, [selectedCategory, skillsGrouped]);

  const rowA = useMemo(() => skills.slice(0, Math.ceil(skills.length / 2)), [skills]);
  const rowB = useMemo(() => skills.slice(Math.ceil(skills.length / 2)), [skills]);

  return (
    <SectionShell
      id="skills"
      indexLabel="02"
      eyebrow="Skills & Tech Stack"
      title="Core Technologies & Engineering Stack"
      description="Curated capabilities across AI & Data Science, modern full-stack web engineering, and the SAP cloud ecosystem."
    >
      {/* Dual-row kinetic tech marquee */}
      {!loading && skills.length > 0 && (
        <div className="marquee-container marquee-mask mb-12 space-y-3 overflow-hidden py-1">
          <div className="marquee-track gap-3 pr-3">
            {[...rowA, ...rowA].map((skill, idx) => (
              <div
                key={`a-${skill.name}-${idx}`}
                className="flex shrink-0 items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-2 text-xs text-zinc-200 backdrop-blur"
              >
                <TechIcon name={skill.icon} className="h-3.5 w-3.5 text-champagne-300" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
          <div className="marquee-track-reverse gap-3 pr-3">
            {[...rowB, ...rowB].map((skill, idx) => (
              <div
                key={`b-${skill.name}-${idx}`}
                className="flex shrink-0 items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.05] px-4 py-2 text-xs text-zinc-200 backdrop-blur"
              >
                <TechIcon name={skill.icon} className="h-3.5 w-3.5 text-violet-300" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category filter pills */}
      {categories.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.025] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-champagne-300/48 bg-gradient-to-r from-violet-700/50 via-purple-600/38 to-champagne-400/28 shadow-[0_0_24px_-8px_rgba(232,200,122,0.58)]"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass-panel h-40 animate-pulse rounded-2xl p-6" />
          ))}
        </div>
      ) : skills.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-zinc-400">
          Technology stack is currently unavailable. Please check back shortly.
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EASE_CINEMATIC }}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleGroups.map((group, groupIdx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: groupIdx * 0.05, ease: EASE_CINEMATIC }}
              >
                <TiltCard maxTilt={5} className="glass-panel sheen-surface glass-panel-hover p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          CATEGORY_DOT[group.category] || 'bg-violet-400'
                        }`}
                      />
                      <h3 className="font-display text-base font-semibold text-white">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-champagne-200/70">
                      {String(group.items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="skill-visual-rail mb-4" aria-hidden="true" />

                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill._id || skill.name}
                        className="group/chip flex items-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-xs text-zinc-200 transition duration-200 hover:-translate-y-0.5 hover:border-champagne-300/50 hover:bg-gradient-to-r hover:from-violet-600/18 hover:to-champagne-400/15 hover:text-white"
                      >
                        <TechIcon
                          name={skill.icon}
                          className="h-3.5 w-3.5 text-champagne-300/90 transition group-hover/chip:scale-110 group-hover/chip:text-champagne-200"
                        />
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </SectionShell>
  );
}
