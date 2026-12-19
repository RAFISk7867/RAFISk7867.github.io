import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function TiltCard({ children, className = '', maxTilt = 7, onClick, role, tabIndex }) {
  const ref = useRef(null);
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div style={{ perspective: '1200px' }} className="h-full">
      <motion.div
        ref={ref}
        onClick={onClick}
        role={role}
        tabIndex={tabIndex}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick(e);
                }
              }
            : undefined
        }
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        animate={{
          rotateX: state.rx,
          rotateY: state.ry,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 24, mass: 0.5 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative h-full overflow-hidden rounded-2xl ${className}`}
      >
        {/* Linear-style cursor-tracked 1px spotlight border ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-[1px] transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${state.gx}% ${state.gy}%, rgba(232, 200, 122, 0.72), rgba(139, 92, 246, 0.5) 42%, transparent 72%)`,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Soft internal cursor spotlight wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${state.gx}% ${state.gy}%, rgba(139, 92, 246, 0.16), rgba(212, 175, 55, 0.08) 40%, transparent 72%)`,
          }}
        />

        <div className="relative z-20 flex h-full flex-col">{children}</div>
      </motion.div>
    </div>
  );
}
