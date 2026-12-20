import React from 'react';

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Subtle monochrome studio spotlight */}
      <div
        className="absolute inset-0"
        style={{ background: 'var(--studio-halo)' }}
      />

      {/* Minimal architectural grid */}
      <div className="studio-grid-bg absolute inset-0 opacity-75" />

      {/* Fine film grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
