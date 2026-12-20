import React from 'react';
import {
  ArrowUpRight,
  Gamepad2,
  Github,
  KanbanSquare,
  Landmark,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { PROJECTS } from '../data/profile';
import SectionHeader from './SectionHeader';
import SpatialCard from './SpatialCard';

const ICON_MAP = {
  Landmark,
  KanbanSquare,
  Users,
  ShieldAlert,
  Gamepad2,
};

export default function Projects() {
  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Workflow systems, networking platforms, and interactive web applications engineered with clarity."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {PROJECTS.map((project, index) => {
            const Icon = ICON_MAP[project.icon] || Landmark;

            return (
              <SpatialCard
                key={project.id}
                maxTilt={5}
                delay={index * 0.06}
                className={`${project.colSpan} flex`}
              >
                <div className="flex h-full flex-col">
                  {/* Minimal monochrome editorial header */}
                  <div
                    className="relative overflow-hidden border-b px-6 py-7"
                    style={{
                      borderColor: 'var(--glass-border)',
                      background:
                        'linear-gradient(135deg, var(--pill-bg-hover) 0%, transparent 100%)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-40"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
                        backgroundSize: '26px 26px',
                      }}
                    />

                    <div className="relative flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105"
                          style={{
                            borderColor: 'var(--pill-border)',
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--fg)',
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span
                          className="font-poster text-2xl tracking-wider opacity-30"
                          style={{ color: 'var(--fg)' }}
                        >
                          {project.index}
                        </span>
                      </div>

                      <span
                        className="rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide uppercase"
                        style={{
                          borderColor: 'var(--pill-border)',
                          backgroundColor: 'var(--pill-bg)',
                          color: 'var(--fg-muted)',
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3
                      className="font-display text-xl font-semibold leading-snug"
                      style={{ color: 'var(--fg)' }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((techItem) => (
                        <span
                          key={`${project.id}-${techItem}`}
                          className="rounded-full border px-3 py-1 text-[11px] font-medium"
                          style={{
                            borderColor: 'var(--pill-border)',
                            backgroundColor: 'var(--pill-bg)',
                            color: 'var(--fg-muted)',
                          }}
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                      {/* TODO: Update project.githubUrl in src/data/profile.js for each individual repository */}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="spatial-pill inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      {/* TODO: Update project.liveUrl in src/data/profile.js when a live demo is deployed */}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        <span>{project.liveLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </SpatialCard>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs" style={{ color: 'var(--fg-subtle)' }}>
          All repository links currently route to{' '}
          <a
            href="https://github.com/Ashwanityagii"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-opacity hover:opacity-100"
            style={{ color: 'var(--fg)' }}
          >
            github.com/Ashwanityagii
          </a>{' '}
          — swap individual repo &amp; demo links inside{' '}
          <code className="rounded border px-1.5 py-0.5" style={{ borderColor: 'var(--pill-border)' }}>
            src/data/profile.js
          </code>
          .
        </p>
      </div>
    </section>
  );
}
