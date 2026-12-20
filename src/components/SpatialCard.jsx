import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

/**
 * Monochrome Spatial glass card with subtle 3D perspective tilt,
 * cursor-tracking specular spotlight, and 1px hairline border glare.
 */
export default function SpatialCard({
  children,
  className = '',
  maxTilt = 6,
  delay = 0,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24, mass: 0.45 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24, mass: 0.45 });

  const spotlightBg = useMotionTemplate`radial-gradient(400px circle at ${pointerX}px ${pointerY}px, var(--spotlight-color), transparent 68%)`;
  const borderGlowMask = useMotionTemplate`radial-gradient(280px circle at ${pointerX}px ${pointerY}px, var(--border-glow), transparent 68%)`;

  const handlePointerMove = (event) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    pointerX.set(x);
    pointerY.set(y);

    if (!prefersReducedMotion) {
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      rotateYRaw.set(((x - midX) / midX) * maxTilt);
      rotateXRaw.set(-((y - midY) / midY) * maxTilt);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="spatial-glass group relative h-full w-full overflow-hidden rounded-3xl"
      >
        {/* Cursor-tracking specular light */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className={`pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Cursor-tracking hairline border sheen */}
        <motion.div
          aria-hidden="true"
          style={{
            background: borderGlowMask,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
          className={`pointer-events-none absolute inset-0 rounded-3xl p-[1px] transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className="relative z-10 h-full w-full"
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(14px)' }}
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
