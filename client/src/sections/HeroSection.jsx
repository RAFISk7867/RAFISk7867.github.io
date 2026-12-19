import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { HeroScene } from '../3d/HeroScene';
import { MagneticButton } from '../components/MagneticButton';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { EASE_CINEMATIC } from '../animations/motionVariants';

const MILESTONE_ITEMS = [
  'Guinness World Record Holder · 2025',
  '3× SAP Certified Developer & Architect',
  'Agentathon 2025 Finalist',
  'NVIDIA Deep Learning Competency',
  'Full Stack MERN · SmartBridge',
  'AWS Cloud · EduSkills / AICTE',
  'Vidyodaya AI · Live App',
  'Jananetra AI · Computer Vision',
  'Saathi AI Hub · Healthcare AI',
];

function AnimatedName({ text, introReady, reducedMotion }) {
  const letters = text.split('');
  return (
    <span className="inline-flex flex-wrap" aria-label={text}>
      {letters.map((char, idx) => (
        <span key={`${char}-${idx}`} className="inline-block overflow-hidden pb-1">
          <motion.span
            aria-hidden="true"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { y: '105%', opacity: 0, rotateX: -65, transformPerspective: 700 }
            }
            animate={introReady ? { y: '0%', opacity: 1, rotateX: 0 } : {}}
            transition={{
              duration: 0.72,
              delay: reducedMotion ? 0 : 0.14 + idx * 0.048,
              ease: EASE_CINEMATIC,
            }}
            className="text-gradient-name inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function HolographicPortrait({ profile, introReady, reducedMotion }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springRx = useSpring(rx, { stiffness: 190, damping: 20, mass: 0.5 });
  const springRy = useSpring(ry, { stiffness: 190, damping: 20, mass: 0.5 });
  const [holo, setHolo] = useState({ x: 50, y: 30, active: false });

  const handleMove = (e) => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rx.set(-(ny - 0.5) * 15);
    ry.set((nx - 0.5) * 15);
    setHolo({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    setHolo((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.86, y: 36, rotateY: -12, transformPerspective: 1200 }}
      animate={introReady ? { opacity: 1, scale: 1, y: 0, rotateY: 0 } : {}}
      transition={{ duration: 0.95, delay: 0.28, ease: EASE_CINEMATIC }}
      style={{ perspective: '1200px' }}
      className="relative mx-auto w-full max-w-[310px] sm:max-w-[335px] lg:col-span-5 lg:ml-auto lg:mr-2"
    >
      {/* Floating ambient breathing aura behind profile photo */}
      <div
        aria-hidden="true"
        className="aura-breathe pointer-events-none absolute -inset-7 rounded-[3.2rem] blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 28% 24%, rgba(139,92,246,0.5), transparent 60%), radial-gradient(circle at 78% 78%, rgba(212,175,55,0.42), transparent 58%)',
        }}
      />

      {/* Continuous gentle holographic float */}
      <motion.div
        animate={reducedMotion ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX: springRx, rotateY: springRy, transformStyle: 'preserve-3d' }}
          className="relative"
        >
          {/* Spinning holographic conic neon border */}
          <div className="conic-ring-accent rounded-[2.15rem] p-[2px] shadow-[0_28px_80px_-14px_rgba(0,0,0,0.82),0_0_54px_-12px_rgba(139,92,246,0.58)]">
            <div className="sheen-surface cert-light-sweep group relative overflow-hidden rounded-[2.05rem] bg-[#070811] p-2">
              <div className="relative overflow-hidden rounded-[1.6rem] bg-[#090b14]">
                {profile?.profilePhoto ? (
                  <>
                    <motion.img
                      initial={reducedMotion ? {} : { scale: 1.07, opacity: 0.7 }}
                      animate={introReady ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 1.05, delay: 0.35, ease: EASE_CINEMATIC }}
                      src={profile.profilePhoto}
                      alt={profile.fullName || 'Shaik Rafi'}
                      className="aspect-[4/4.75] w-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.045]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#040409]/45 to-transparent"
                    />
                    {/* Soft holographic reflection sheen following mouse cursor */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: holo.active ? 1 : 0,
                        background: `radial-gradient(280px circle at ${holo.x}% ${holo.y}%, rgba(250, 241, 214, 0.16), rgba(167, 139, 250, 0.1) 42%, transparent 72%)`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-champagne-200/18"
                    />
                  </>
                ) : (
                  <PlaceholderFrame
                    label="Portrait"
                    sublabel="Image unavailable."
                    aspect="aspect-[4/5]"
                    rounded="rounded-[1.6rem]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Floating 3D-depth glass badge — top-left */}
          <motion.div
            animate={reducedMotion ? {} : { y: [0, -7, 0], x: [0, -2, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transform: 'translateZ(40px)' }}
            className="glass-panel badge-glow-violet absolute -left-5 -top-4 hidden items-center gap-2 rounded-2xl border border-violet-400/45 px-3 py-2 sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-violet-500/25 text-violet-200">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xs font-semibold text-white">3× SAP Certified</p>
              <p className="font-mono text-[9px] text-champagne-200/85">Credly Verified</p>
            </div>
          </motion.div>

          {/* Floating 3D-depth glass badge — bottom-right */}
          <motion.div
            animate={reducedMotion ? {} : { y: [0, 7, 0], x: [0, 2, 0] }}
            transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            style={{ transform: 'translateZ(44px)' }}
            className="glass-panel badge-glow-gold absolute -bottom-4 -right-3 hidden items-center gap-2 rounded-2xl border border-amber-400/40 px-3 py-2 sm:flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-400/18 text-amber-300">
              <Trophy className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xs font-semibold text-amber-100">GWR &apos;25</p>
              <p className="font-mono text-[9px] text-amber-200/85">Record Holder</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection({ profile, isMobile, reducedMotion, introReady }) {
  const [activeTitleIndex, setActiveTitleIndex] = useState(0);
  const titles = profile?.titles?.length
    ? profile.titles
    : [
        'AI & Data Science Engineer',
        'Full Stack Developer',
        'SAP Developer',
        'Guinness World Record Holder',
      ];

  useEffect(() => {
    if (reducedMotion || titles.length <= 1) return undefined;
    const id = setInterval(() => {
      setActiveTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(id);
  }, [reducedMotion, titles.length]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 pb-24 pt-20 md:px-10 md:pb-24 lg:px-16"
    >
      {/* Interactive 3D AI Universe */}
      <HeroScene isMobile={isMobile} reducedMotion={reducedMotion} />

      {/* Subtle animated sweeping light beam across Hero */}
      {!reducedMotion && <div className="hero-light-beam" aria-hidden="true" />}

      {/* Directional contrast vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#040409]/92 via-[#040409]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#040409] to-transparent"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl items-center gap-12 py-8 lg:grid-cols-12">
        {/* Left Typography Stack */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={introReady ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.65, delay: 0.04, ease: EASE_CINEMATIC }}
            className="mb-6 flex flex-wrap items-center gap-2.5"
          >
            <div className="badge-glow-gold inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/[0.09] px-3 py-1.5 backdrop-blur-md">
              <Award className="h-3.5 w-3.5 text-amber-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-100">
                Guinness World Record Holder
              </span>
            </div>
          </motion.div>

          {/* Character-by-character 3D Animated Shifting Gold-Violet Name + Shimmer */}
          <h1 className="font-display text-5xl font-bold tracking-tight drop-shadow-[0_6px_28px_rgba(212,175,55,0.22)] sm:text-6xl md:text-7xl lg:text-[5.5rem] lg:leading-[1.04]">
            <span className="name-shimmer-wrap">
              <AnimatedName
                text={profile?.fullName || 'Shaik Rafi'}
                introReady={introReady}
                reducedMotion={reducedMotion}
              />
            </span>
          </h1>

          {/* Staggered Headline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={introReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.72, delay: 0.56, ease: EASE_CINEMATIC }}
            className="mt-4 font-display text-xl font-medium tracking-tight text-zinc-100 sm:text-2xl md:text-[1.75rem]"
          >
            {profile?.headline || 'Building Intelligent Solutions. Engineering the Future.'}
          </motion.p>

          {/* Morphing Role Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={introReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.68, ease: EASE_CINEMATIC }}
            className="mt-5 flex h-9 items-center"
          >
            <span className="mr-3 h-2 w-2 rounded-full bg-champagne-300 shadow-[0_0_12px_rgba(232,200,122,0.95)]" />
            <div className="relative flex h-9 items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={titles[activeTitleIndex]}
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -22, opacity: 0 }}
                  transition={{ duration: 0.38, ease: EASE_CINEMATIC }}
                  className="font-mono text-sm font-medium tracking-[0.06em] text-champagne-200 sm:text-base"
                >
                  {titles[activeTitleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Supporting Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={introReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.72, delay: 0.78, ease: EASE_CINEMATIC }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300/85 md:text-[17px]"
          >
            {profile?.supportingIntro ||
              'I build intelligent applications, modern web experiences, and innovative software solutions by combining AI, full-stack engineering, and enterprise technologies.'}
          </motion.p>

          {/* Magnetic CTA Actions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={introReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.72, delay: 0.88, ease: EASE_CINEMATIC }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton onClick={() => scrollToSection('projects')} className="btn-primary">
              View My Projects
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            {profile?.resumeUrl && (
              <MagneticButton
                href={profile.resumeUrl}
                download="Shaik-Rafi-Resume.pdf"
                ariaLabel="Download Shaik Rafi Resume PDF"
                className="btn-ghost"
              >
                <Download className="h-4 w-4 text-violet-300" />
                Download Resume
              </MagneticButton>
            )}

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4 text-champagne-300" />
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Domain tags & Social quick links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={introReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.72, delay: 0.98, ease: EASE_CINEMATIC }}
            className="mt-9 flex flex-wrap items-center gap-2.5"
          >
            {titles.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-champagne-300/45 hover:text-champagne-100"
              >
                {tag}
              </span>
            ))}

            {(profile?.socialLinks?.linkedin || profile?.socialLinks?.github) && (
              <div className="ml-1 flex items-center gap-2 border-l border-white/15 pl-3">
                {profile.socialLinks.linkedin && (
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Shaik Rafi on LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:-translate-y-0.5 hover:border-champagne-300/60 hover:bg-champagne-400/15 hover:text-champagne-100 hover:shadow-[0_0_16px_rgba(232,200,122,0.45)]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                )}
                {profile.socialLinks.github && (
                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Shaik Rafi on GitHub"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-500/15 hover:text-violet-200 hover:shadow-[0_0_16px_rgba(139,92,246,0.45)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </div>

        {/* Right Floating Holographic 3D Tilt Portrait */}
        <HolographicPortrait
          profile={profile}
          introReady={introReady}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Infinite Verified Milestones Ticker Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={introReady ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.05, duration: 0.7, ease: EASE_CINEMATIC }}
        className="marquee-container marquee-mask relative z-10 mx-auto mb-0 mt-4 w-full max-w-6xl overflow-hidden rounded-full border border-white/[0.09] bg-white/[0.025] py-2.5 backdrop-blur-md"
      >
        <div className="marquee-track items-center gap-8 pr-8">
          {[...MILESTONE_ITEMS, ...MILESTONE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex shrink-0 items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-zinc-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-champagne-300 shadow-[0_0_8px_rgba(232,200,122,0.85)]" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={introReady ? { opacity: 1 } : {}}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="absolute bottom-20 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-zinc-500 transition hover:text-champagne-200 lg:hidden"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.button>
    </section>
  );
}
