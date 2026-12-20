import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-12 max-w-2xl text-center md:mb-14"
    >
      <p
        className="mb-3 text-xs font-semibold tracking-[0.26em] uppercase"
        style={{ color: 'var(--fg-subtle)' }}
      >
        {eyebrow}
      </p>
      <h2
        className="font-poster text-4xl tracking-wide uppercase sm:text-5xl md:text-6xl"
        style={{ color: 'var(--fg)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-base leading-relaxed sm:text-lg"
          style={{ color: 'var(--fg-muted)' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
