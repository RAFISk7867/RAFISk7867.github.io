import { motion } from 'framer-motion';
import { BrainCircuit, Cloud, Code2, Compass, Download, Sparkles } from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { TiltCard } from '../components/TiltCard';
import { EASE_CINEMATIC } from '../animations/motionVariants';

export function AboutSection({ profile }) {
  const pillars = [
    {
      title: 'AI & Data Science Journey',
      icon: BrainCircuit,
      accent: 'text-violet-300',
      border: 'border-violet-500/20',
      body:
        profile?.journeyAI ||
        'Exploring Machine Learning, Deep Learning, Computer Vision, and Generative AI.',
    },
    {
      title: 'Full Stack Engineering',
      icon: Code2,
      accent: 'text-champagne-300',
      border: 'border-champagne-300/22',
      body:
        profile?.journeyFullStack ||
        'Building responsive web applications with React.js, Node.js, Express.js, MongoDB, and PostgreSQL.',
    },
    {
      title: 'SAP Development Journey',
      icon: Cloud,
      accent: 'text-purple-300',
      border: 'border-purple-400/25',
      body:
        profile?.journeySAP ||
        'Developing enterprise solutions with ABAP Cloud, SAP BTP, SAP CAP, and SAP Business AI.',
    },
  ];

  return (
    <SectionShell
      id="about"
      indexLabel="01"
      eyebrow="About Me"
      title="Bridging Intelligence, Web Craft, and Enterprise Scale"
      description={
        profile?.aboutBio ||
        'Shaik Rafi focuses on combining Artificial Intelligence, modern full-stack software engineering, and SAP cloud technologies to solve practical real-world problems.'
      }
    >
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left portrait & quick profile summary */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
          className="lg:sticky lg:top-20 lg:col-span-4 lg:self-start"
        >
          <TiltCard
            maxTilt={4}
            className="glass-panel sheen-surface rounded-3xl border border-white/10 p-5"
          >
            {profile?.profilePhoto ? (
              <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0a0c12]">
                <img
                  src={profile.profilePhoto}
                  alt={profile.fullName || 'Shaik Rafi'}
                  className="aspect-[4/4.5] w-full object-cover object-[50%_20%] transition-transform duration-700 hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040409]/75 via-transparent to-transparent"
                />
              </div>
            ) : (
              <PlaceholderFrame
                label="Portrait"
                sublabel="Image unavailable."
                aspect="aspect-[4/4.4]"
                rounded="rounded-2xl"
              />
            )}

            <div className="mt-5 flex flex-col gap-4">
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  {profile?.fullName || 'Shaik Rafi'}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-champagne-200/85">
                  {profile?.location || 'AI · Full Stack · SAP'}
                </p>
              </div>

              {profile?.resumeUrl ? (
                <div className="flex gap-2">
                  <a
                    href={profile.resumeUrl}
                    download="Shaik-Rafi-Resume.pdf"
                    className="btn-primary flex-1 justify-center px-4 py-2.5 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Resume
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost px-3.5 py-2.5 text-xs"
                  >
                    View
                  </a>
                </div>
              ) : null}
            </div>
          </TiltCard>
        </motion.div>

        {/* Right Bento Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const spanWide = idx === 0;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_CINEMATIC }}
                className={spanWide ? 'sm:col-span-2' : ''}
              >
                <TiltCard
                  maxTilt={4.5}
                  className={`glass-panel sheen-surface h-full border ${pillar.border} bg-gradient-to-br from-white/[0.03] to-transparent p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] shadow-lg ${pillar.accent}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300/85">{pillar.body}</p>
                </TiltCard>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE_CINEMATIC }}
            className="sm:col-span-2"
          >
            <TiltCard
              maxTilt={3}
              className="glass-panel sheen-surface rounded-3xl border border-champagne-300/22 bg-gradient-to-r from-violet-700/[0.09] via-[#0e0b16]/82 to-champagne-400/[0.08] p-6 md:p-7"
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-200">
                <Compass className="h-3.5 w-3.5 text-champagne-300" />
                Career Direction &amp; Focus Areas
              </div>
              <p className="text-sm leading-relaxed text-zinc-200 md:text-[15px]">
                {profile?.careerGoals ||
                  'Focused on building scalable, intelligent software and enterprise solutions.'}
              </p>

              {profile?.interests?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200 transition hover:border-champagne-300/45 hover:bg-champagne-400/12"
                    >
                      <Sparkles className="h-3 w-3 text-champagne-300" />
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
