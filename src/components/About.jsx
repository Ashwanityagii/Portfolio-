import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Code2, Download, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import MagneticButton from './MagneticButton';
import SpatialCard from './SpatialCard';
import SectionHeader from './SectionHeader';

const STACK_ROWS = [
  { label: 'Frontend', value: 'React.js • HTML5 • CSS3' },
  { label: 'Backend', value: 'Node.js • Express.js' },
  { label: 'Databases', value: 'MongoDB • MySQL' },
  { label: 'Core CS', value: 'DSA • C • C++ • Java' },
];

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Introduction"
          title="About Me"
          subtitle={PROFILE.shortRole}
        />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="spatial-pill mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium sm:text-sm">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--fg)' }}
              />
              <MapPin className="h-3.5 w-3.5 opacity-75" />
              <span>{PROFILE.badgeText}</span>
            </div>

            <p
              className="text-lg leading-relaxed sm:text-xl"
              style={{ color: 'var(--fg-muted)' }}
            >
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                as="a"
                href="#projects"
                className="editorial-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold sm:text-base"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={PROFILE.resumeUrl}
                download
                className="spatial-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold sm:text-base"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Editorial Spatial Snapshot Card */}
          <div className="lg:col-span-5">
            <SpatialCard maxTilt={7} delay={0.12}>
              <div className="p-6 sm:p-7">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border"
                      style={{
                        borderColor: 'var(--pill-border)',
                        backgroundColor: 'var(--pill-bg)',
                        color: 'var(--fg)',
                      }}
                    >
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold" style={{ color: 'var(--fg)' }}>
                        Full-Stack Profile
                      </p>
                      <p className="text-xs" style={{ color: 'var(--fg-subtle)' }}>
                        R.K.G.I.T • 2025 – 2029
                      </p>
                    </div>
                  </div>
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium"
                    style={{ borderColor: 'var(--pill-border)', color: 'var(--fg-muted)' }}
                  >
                    <Terminal className="h-3 w-3" />
                    <span>MERN</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {STACK_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                      style={{
                        borderColor: 'var(--pill-border)',
                        backgroundColor: 'var(--pill-bg)',
                      }}
                    >
                      <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--fg-subtle)' }}>
                        {row.label}
                      </span>
                      <span className="text-right text-xs font-medium sm:text-[13px]" style={{ color: 'var(--fg)' }}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SpatialCard>
          </div>
        </div>
      </div>
    </section>
  );
}
