import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Layers, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/profile';
import SectionHeader from './SectionHeader';
import SpatialCard from './SpatialCard';

const ICON_MAP = { Layers, Code2, Database, Sparkles };

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills & Toolkit"
          subtitle="Full-stack engineering technologies, computer science fundamentals, and collaborative strengths."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Layers;
            return (
              <SpatialCard
                key={category.id}
                maxTilt={5}
                delay={index * 0.07}
                className={category.colSpan}
              >
                <div className="flex h-full flex-col p-6 sm:p-8">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                        style={{
                          borderColor: 'var(--pill-border)',
                          backgroundColor: 'var(--pill-bg)',
                          color: 'var(--fg)',
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3
                          className="font-display text-xl font-semibold sm:text-2xl"
                          style={{ color: 'var(--fg)' }}
                        >
                          {category.title}
                        </h3>
                        <p className="mt-1 text-sm" style={{ color: 'var(--fg-muted)' }}>
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className="font-poster text-2xl tracking-wider opacity-25"
                      style={{ color: 'var(--fg)' }}
                    >
                      {category.index}
                    </span>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2.5">
                    {category.skills.map((skill, skillIdx) => (
                      <motion.span
                        key={`${category.id}-${skill}`}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: index * 0.05 + skillIdx * 0.03 }}
                        whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
                        className="spatial-pill cursor-default rounded-full px-4 py-2 text-sm font-medium"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </SpatialCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
