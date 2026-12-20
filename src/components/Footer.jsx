import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-4 pb-8 sm:px-6">
      <div className="spatial-glass mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-full px-6 py-4 text-center sm:flex-row sm:text-left">
        <p className="text-xs sm:text-sm" style={{ color: 'var(--fg-muted)' }}>
          &copy; {year}{' '}
          <span className="font-semibold" style={{ color: 'var(--fg)' }}>
            {PROFILE.name}
          </span>
          .
        </p>

        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth',
            })
          }
          aria-label="Scroll back to top"
          className="spatial-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
