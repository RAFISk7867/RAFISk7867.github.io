import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function TrailNode({ x, y, stiffness, damping, size, opacity, color, visible }) {
  const sx = useSpring(x, { stiffness, damping, mass: 0.4 });
  const sy = useSpring(y, { stiffness, damping, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: sx,
        y: sy,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        backgroundColor: color,
        boxShadow: `0 0 ${size * 2.5}px ${color}`,
      }}
      animate={{ opacity: visible ? opacity : 0 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[94] rounded-full"
    />
  );
}

const TRAIL_NODES = [
  { stiffness: 280, damping: 24, size: 7, opacity: 0.6, color: '#f3e1a6' },
  { stiffness: 210, damping: 22, size: 6, opacity: 0.45, color: '#e8c87a' },
  { stiffness: 165, damping: 22, size: 5.5, opacity: 0.36, color: '#d8b4fe' },
  { stiffness: 128, damping: 22, size: 5, opacity: 0.26, color: '#a78bfa' },
  { stiffness: 96, damping: 22, size: 4, opacity: 0.16, color: '#8b5cf6' },
];

export function CustomCursor({ disabled = false }) {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.45 });

  const glowX = useSpring(mouseX, { stiffness: 82, damping: 24, mass: 0.85 });
  const glowY = useSpring(mouseY, { stiffness: 82, damping: 24, mass: 0.85 });

  useEffect(() => {
    if (disabled) return undefined;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target;
      const interactive =
        target instanceof Element &&
        Boolean(
          target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hover"]')
        );
      setIsHovering(interactive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [disabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Wide mouse-following violet & champagne atmospheric light */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none fixed left-0 top-0 z-[5] -ml-60 -mt-60 h-[480px] w-[480px] rounded-full blur-[95px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.16) 0%, rgba(212,175,55,0.09) 42%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Soft luminous trailing particles */}
      {TRAIL_NODES.map((node, i) => (
        <TrailNode key={i} x={mouseX} y={mouseY} visible={visible} {...node} />
      ))}

      {/* Precision magnetic ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isHovering ? 1.75 : 1,
          opacity: visible ? (isHovering ? 0.95 : 0.55) : 0,
          borderColor: isHovering ? 'rgba(232, 200, 122, 0.88)' : 'rgba(196, 181, 253, 0.55)',
          boxShadow: isHovering
            ? '0 0 24px rgba(232, 200, 122, 0.5)'
            : '0 0 12px rgba(139, 92, 246, 0.28)',
        }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-4 -mt-4 h-8 w-8 rounded-full border"
      />

      {/* Glowing champagne core cursor dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          boxShadow: '0 0 14px rgba(243, 225, 166, 0.95)',
        }}
        animate={{
          scale: isHovering ? 0.65 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none fixed left-0 top-0 z-[96] -ml-1 -mt-1 h-2 w-2 rounded-full bg-champagne-100"
      />
    </>
  );
}
