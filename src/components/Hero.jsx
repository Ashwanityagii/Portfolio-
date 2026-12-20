import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

/**
 * Editorial monochrome poster hero inspired by the user's reference:
 * - Giant condensed uppercase "ASHWANI TYAGI" text directly behind the cutout portrait
 * - Centered transparent cutout photo with seamless bottom vignette fade
 * - Subtle opposing spatial mouse parallax between text layer & portrait layer
 * - Flanking captions directly under the giant wordmark + bottom social & handle anchors
 */
export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 24, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 24, mass: 0.6 });

  const textX = useTransform(springX, [-1, 1], [14, -14]);
  const textY = useTransform(springY, [-1, 1], [8, -8]);
  const photoX = useTransform(springX, [-1, 1], [-10, 10]);
  const photoY = useTransform(springY, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const onPointerMove = (event) => {
      mouseX.set((event.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pt-20"
    >
      {/* Subtle radial spotlight behind Ashwani's portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--studio-halo)' }}
      />

      {/* Giant Background Typography Layer: ASHWANI   TYAGI */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: textX, y: textY }}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-[42%] z-10 grid -translate-y-1/2 select-none grid-cols-1 items-center px-3 sm:top-[44%] sm:grid-cols-[1fr_auto_1fr] sm:px-6 md:px-10"
      >
        <span
          className="font-poster block whitespace-nowrap text-center leading-[0.86] tracking-[0.015em] uppercase sm:justify-self-end sm:pr-3 md:pr-5"
          style={{
            color: 'var(--poster-text)',
            fontSize: 'clamp(4.4rem, 12.6vw, 13.8rem)',
          }}
        >
          {PROFILE.firstName}
        </span>

        {/* Center gap keeps portrait head mathematically framed between first & last name */}
        <span className="hidden sm:block sm:w-[11vw] sm:max-w-[180px]" />

        <span
          className="font-poster block whitespace-nowrap text-center leading-[0.86] tracking-[0.015em] uppercase sm:justify-self-start sm:pl-3 md:pl-5"
          style={{
            color: 'var(--poster-text)',
            fontSize: 'clamp(4.4rem, 12.6vw, 13.8rem)',
          }}
        >
          {PROFILE.lastName}
        </span>
      </motion.div>

      {/* Flanking Editorial Captions directly beneath the giant text (desktop/tablet) */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-[63%] z-10 hidden items-center justify-between px-8 sm:flex md:top-[62%] md:px-12 lg:px-16"
      >
        <p
          className="text-xs font-medium tracking-[0.14em] uppercase md:text-sm"
          style={{ color: 'var(--fg)', opacity: 0.85 }}
        >
          {PROFILE.heroLeftCaption}
        </p>
        <p
          className="text-right text-xs font-medium tracking-[0.14em] uppercase md:text-sm"
          style={{ color: 'var(--fg)', opacity: 0.85 }}
        >
          {PROFILE.heroRightCaption}
        </p>
      </motion.div>

      {/* Accessible screen-reader / SEO H1 */}
      <h1 className="sr-only">
        {PROFILE.name} — {PROFILE.shortRole}
      </h1>

      {/* Foreground Centered Portrait Cutout */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: photoX, y: photoY }}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-20 mx-auto mt-auto flex w-full max-w-[920px] items-end justify-center px-4"
      >
        <img
          src={PROFILE.portraitUrl}
          alt="Portrait of Ashwani Tyagi in a black suit"
          className="portrait-mono h-[68svh] w-auto max-w-none object-contain object-bottom sm:h-[78svh] md:h-[84svh] lg:h-[87svh]"
        />
      </motion.div>

      {/* Seamless Bottom Fade Blend (melts suit into background canvas like reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[34svh]"
        style={{ background: 'var(--fade-bottom)' }}
      />

      {/* Bottom Corner Anchors: Social icons left, Handle + Scroll / Resume right */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-40 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-5 pb-7 sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:px-8 sm:pb-8 md:px-12"
      >
        {/* Left: Circular social icon buttons */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ashwani Tyagi on GitHub"
            className="spatial-pill flex h-10 w-10 items-center justify-center rounded-full hover:scale-105"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ashwani Tyagi on LinkedIn"
            className="spatial-pill flex h-10 w-10 items-center justify-center rounded-full hover:scale-105"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.socials.email}`}
            aria-label="Email Ashwani Tyagi"
            className="spatial-pill flex h-10 w-10 items-center justify-center rounded-full hover:scale-105"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        {/* Center subtle scroll cue on desktop */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="hidden items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase transition-opacity hover:opacity-100 md:inline-flex"
          style={{ color: 'var(--fg)', opacity: 0.65 }}
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>

        {/* Right: Handle + Resume CTA */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs font-medium tracking-wide transition-opacity hover:opacity-100 sm:inline-block"
            style={{ color: 'var(--fg)', opacity: 0.8 }}
          >
            {PROFILE.socials.githubHandle}
          </a>
          <a
            href={PROFILE.resumeUrl}
            download
            className="editorial-btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
