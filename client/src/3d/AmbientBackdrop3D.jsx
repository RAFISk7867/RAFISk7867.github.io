import { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function buildStars(count) {
  const stars = [];
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const size = rand() > 0.78 ? 2.5 : rand() > 0.4 ? 1.7 : 1.1;
    const colors = ['#faf1d6', '#e8c87a', '#c4b5fd', '#d8b4fe'];
    stars.push({
      id: i,
      left: `${(rand() * 100).toFixed(2)}%`,
      top: `${(rand() * 100).toFixed(2)}%`,
      size,
      color: colors[i % colors.length],
      dur: `${(3.2 + rand() * 4.5).toFixed(2)}s`,
      delay: `${(rand() * 5).toFixed(2)}s`,
    });
  }
  return stars;
}

export function AmbientBackdrop() {
  const stars = useMemo(() => buildStars(46), []);
  const { scrollYProgress } = useScroll();

  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const orbThreeY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const starsY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Crisp scroll-parallax champagne dot matrix */}
      <motion.div style={{ y: gridY }} className="ambient-grid absolute -inset-10 opacity-75" />

      {/* Twinkling gold & amethyst starfield */}
      <motion.div style={{ y: starsY }} className="absolute -inset-6">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star-twinkle absolute rounded-full"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              boxShadow: `0 0 ${s.size * 3.8}px ${s.color}`,
              '--twinkle-dur': s.dur,
              '--twinkle-delay': s.delay,
            }}
          />
        ))}
      </motion.div>

      {/* Drifting & scroll-reactive royal violet + champagne gold nebula */}
      <motion.div
        style={{
          y: orbOneY,
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.28) 0%, rgba(109, 40, 217, 0.12) 48%, transparent 72%)',
        }}
        className="aurora-orb-1 absolute -left-[10%] -top-[14%] h-[720px] w-[720px] rounded-full blur-[135px]"
      />
      <motion.div
        style={{
          y: orbTwoY,
          background:
            'radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, rgba(147, 51, 234, 0.11) 48%, transparent 72%)',
        }}
        className="aurora-orb-2 absolute -right-[10%] top-[22%] h-[680px] w-[680px] rounded-full blur-[145px]"
      />
      <motion.div
        style={{
          y: orbThreeY,
          background:
            'radial-gradient(circle, rgba(192, 132, 252, 0.16) 0%, rgba(232, 200, 122, 0.08) 46%, transparent 72%)',
        }}
        className="aurora-orb-3 absolute bottom-[-12%] left-[20%] h-[620px] w-[620px] rounded-full blur-[140px]"
      />

      <div className="noise-overlay" />
    </div>
  );
}
