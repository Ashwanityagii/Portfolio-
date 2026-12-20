import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/profile';

export default function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const visibleMap = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibleMap.set(entry.target.id, entry.intersectionRatio));
        let bestId = null;
        let bestRatio = 0;
        sectionIds.forEach((id) => {
          const ratio = visibleMap.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveSection(bestId);
      },
      { rootMargin: '-25% 0px -48% 0px', threshold: [0.05, 0.2, 0.4, 0.65] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'editorial-nav-bar py-3' : 'py-5 sm:py-6'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 md:px-12"
      >
        {/* Left Wordmark — Poster style like reference */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-poster shrink-0 text-xl tracking-[0.06em] uppercase transition-opacity hover:opacity-80 sm:text-2xl"
          style={{ color: 'var(--fg)' }}
        >
          {PROFILE.name}
        </a>

        {/* Centered Minimal Navigation Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="relative py-1 text-sm font-medium tracking-wide transition-opacity duration-200 hover:opacity-100"
                  style={{
                    color: 'var(--fg)',
                    opacity: isActive ? 1 : 0.62,
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px]"
                      style={{ backgroundColor: 'var(--fg)' }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Theme Toggle Pill (matching reference icon) + Mobile Menu */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumeUrl}
            download
            className="spatial-pill hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          {/* Iconic Dark / Light Pill Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative flex h-7 w-[52px] shrink-0 cursor-pointer items-center rounded-full p-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            style={{
              backgroundColor: 'var(--toggle-track)',
              boxShadow:
                theme === 'dark'
                  ? '0 0 22px rgba(255,255,255,0.28)'
                  : '0 0 18px rgba(0,0,0,0.16)',
            }}
          >
            <motion.span
              initial={false}
              animate={{ x: theme === 'dark' ? 24 : 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 500, damping: 32 }
              }
              className="flex h-5 w-5 items-center justify-center rounded-full shadow-sm"
              style={{ backgroundColor: 'var(--toggle-knob)', color: 'var(--toggle-track)' }}
            >
              {theme === 'dark' ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
            </motion.span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="spatial-pill inline-flex h-9 w-9 items-center justify-center rounded-full lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-5 mt-3 overflow-hidden rounded-3xl p-3 sm:mx-8 lg:hidden spatial-glass"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors"
                      style={{
                        backgroundColor: isActive ? 'var(--pill-bg-hover)' : 'transparent',
                        color: 'var(--fg)',
                        opacity: isActive ? 1 : 0.72,
                      }}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--fg)' }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={PROFILE.resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="editorial-btn-primary mt-3 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
