import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeader from './SectionHeader';
import SpatialCard from './SpatialCard';

const CONTACT_ITEMS = [
  {
    id: 'email',
    label: 'Email',
    value: PROFILE.socials.email,
    href: `mailto:${PROFILE.socials.email}`,
    icon: Mail,
    external: false,
    colSpan: 'md:col-span-2',
    copyable: true,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: PROFILE.socials.phoneDisplay,
    href: PROFILE.socials.phoneHref,
    icon: Phone,
    external: false,
    colSpan: 'md:col-span-1',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ashwani-tyagi',
    href: PROFILE.socials.linkedin,
    icon: Linkedin,
    external: true,
    colSpan: 'md:col-span-1',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: PROFILE.socials.githubHandle,
    href: PROFILE.socials.github,
    icon: Github,
    external: true,
    colSpan: 'md:col-span-1',
  },
  {
    id: 'location',
    label: 'Location',
    value: PROFILE.location,
    href: null,
    icon: MapPin,
    external: false,
    colSpan: 'md:col-span-1',
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="relative px-4 pt-20 pb-24 sm:px-6 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact"
          subtitle="Open to full-stack collaborations, open-source contributions, research initiatives, and internships."
        />

        <SpatialCard maxTilt={4}>
          <div className="p-6 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {CONTACT_ITEMS.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex h-full items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover/item:scale-105"
                        style={{
                          borderColor: 'var(--pill-border)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--fg)',
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-xs font-medium tracking-wider uppercase"
                          style={{ color: 'var(--fg-subtle)' }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="mt-0.5 truncate text-sm font-medium sm:text-[15px]"
                          style={{ color: 'var(--fg)' }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>

                    {item.copyable ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="spatial-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    ) : (
                      item.href && (
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:opacity-100"
                          style={{ color: 'var(--fg)' }}
                        />
                      )
                    )}
                  </div>
                );

                if (!item.href) {
                  return (
                    <motion.div
                      key={item.id}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      className={`contact-tile group/item rounded-2xl border p-5 ${item.colSpan}`}
                    >
                      {inner}
                    </motion.div>
                  );
                }

                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    className={`contact-tile group/item rounded-2xl border p-5 ${item.colSpan}`}
                  >
                    {inner}
                  </motion.a>
                );
              })}
            </div>
          </div>
        </SpatialCard>
      </div>
    </section>
  );
}
