import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/profile';
import SectionHeader from './SectionHeader';
import SpatialCard from './SpatialCard';

export default function Education() {
  return (
    <section id="education" className="relative px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="Academic Journey"
          title="Education"
          subtitle="Building a strong computer science foundation alongside hands-on full-stack software engineering."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Monochrome timeline accent line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[1.5px] sm:left-3"
            style={{
              background:
                'linear-gradient(to bottom, var(--fg) 0%, var(--fg-subtle) 70%, transparent 100%)',
              opacity: 0.45,
            }}
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <div key={item.degree} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[1.45rem] flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[2.2rem]"
                  style={{
                    borderColor: 'var(--fg)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--fg)' }}
                  />
                </span>

                <SpatialCard maxTilt={4} delay={idx * 0.08}>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                          style={{
                            borderColor: 'var(--pill-border)',
                            backgroundColor: 'var(--pill-bg)',
                            color: 'var(--fg)',
                          }}
                        >
                          <GraduationCap className="h-6 w-6" />
                        </div>
                        <div>
                          <span
                            className="mb-2 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide uppercase"
                            style={{
                              borderColor: 'var(--pill-border)',
                              backgroundColor: 'var(--pill-bg)',
                              color: 'var(--fg-muted)',
                            }}
                          >
                            {item.status}
                          </span>
                          <h3
                            className="font-display text-xl font-semibold sm:text-2xl"
                            style={{ color: 'var(--fg)' }}
                          >
                            {item.degree}
                          </h3>
                        </div>
                      </div>

                      <div className="spatial-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold sm:text-sm">
                        <Calendar className="h-3.5 w-3.5 opacity-75" />
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <p
                      className="mt-5 flex items-center gap-2 text-sm sm:text-base"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      <MapPin className="h-4 w-4 shrink-0 opacity-70" />
                      <span>{item.institution}</span>
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full border px-3.5 py-1.5 text-xs font-medium"
                          style={{
                            borderColor: 'var(--pill-border)',
                            backgroundColor: 'var(--pill-bg)',
                            color: 'var(--fg)',
                          }}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpatialCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
