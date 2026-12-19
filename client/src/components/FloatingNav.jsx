import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Trophy,
  User,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certifications', label: 'Certs', icon: Award },
  { id: 'experience', label: 'Journey', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function FloatingNav() {
  const [activeId, setActiveId] = useState('hero');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Right-edge unobtrusive section progress dots (desktop) */}
      <nav
        aria-label="Section indicators"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-label={`Navigate to ${item.label}`}
              className="group flex items-center gap-3 py-0.5"
            >
              <span
                className={`hidden font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 2xl:inline ${
                  isActive
                    ? 'translate-x-0 text-violet-300 opacity-100'
                    : 'translate-x-2 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:text-zinc-200 group-hover:opacity-100'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-5 w-1.5 bg-gradient-to-b from-violet-400 to-champagne-300 shadow-[0_0_12px_rgba(232,200,122,0.85)]'
                    : 'h-1.5 w-1.5 bg-white/20 group-hover:bg-champagne-200/70'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Floating glass pill dock (desktop & tablet — adapts on scroll) */}
      <nav
        aria-label="Primary portfolio navigation"
        className={`fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full border px-2 backdrop-blur-2xl transition-all duration-300 md:flex ${
          scrolled
            ? 'border-champagne-300/30 bg-[#090712]/84 py-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.7),0_0_32px_-12px_rgba(212,175,55,0.38),inset_0_1px_0_rgba(255,244,214,0.12)]'
            : 'border-white/10 bg-[#0d0a16]/65 py-2 shadow-[0_16px_44px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,244,214,0.08)]'
        }`}
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeId === item.id ||
            (item.id === 'experience' &&
              ['experience', 'achievements', 'education'].includes(activeId));

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                isActive ? 'text-white' : 'text-zinc-400 hover:-translate-y-0.5 hover:text-zinc-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-dock-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full border border-champagne-300/42 bg-gradient-to-r from-violet-600/48 via-purple-600/35 to-champagne-400/24 shadow-[0_0_22px_-6px_rgba(232,200,122,0.52)]"
                />
              )}
              <Icon
                className={`h-3.5 w-3.5 transition-all duration-200 ${
                  isActive
                    ? 'text-champagne-200 drop-shadow-[0_0_8px_rgba(232,200,122,0.85)]'
                    : 'group-hover:text-violet-300'
                }`}
                strokeWidth={1.8}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Minimal mobile floating menu button + drawer */}
      <button
        type="button"
        onClick={() => setDrawerOpen((prev) => !prev)}
        aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={drawerOpen}
        className="glass-panel fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full text-white md:hidden"
      >
        {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="glass-panel fixed bottom-20 right-5 z-50 w-56 rounded-2xl p-2 md:hidden"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-violet-500/20 text-white'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-violet-300" strokeWidth={1.7} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
