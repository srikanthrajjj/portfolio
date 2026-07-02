import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const RevealFooter: React.FC = () => {
  const sectionRef  = useRef<HTMLElement>(null);
  const line1Ref    = useRef<HTMLDivElement>(null);
  const line2Ref    = useRef<HTMLDivElement>(null);
  const metaRef     = useRef<HTMLDivElement>(null);
  const dividerRef  = useRef<HTMLDivElement>(null);
  const bottomRef   = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // Name lines — scrub-driven reveal: slide up as section enters viewport
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'top 20%',
          scrub: 0.8,
        },
      });

      tl.from(line1Ref.current, {
        yPercent: 100, opacity: 0, ease: 'power3.out',
      }, 0);

      tl.from(line2Ref.current, {
        yPercent: 100, opacity: 0, ease: 'power3.out',
      }, 0.08);

      // Meta row and bottom fade in after name lands
      gsap.from([metaRef.current, dividerRef.current, bottomRef.current], {
        y: 24, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: {
          trigger: metaRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ background: '#000', color: '#fff' }}
    >
      {/* ── Top accent line ───────────────────────────────────────────────── */}
      <div className="w-full h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />

      {/* ── Giant name block ──────────────────────────────────────────────── */}
      <div className="px-4 md:px-8 pt-16 pb-4 overflow-hidden">
        {/* Clip each line so the reveal slides up inside its own mask */}
        <div className="overflow-hidden">
          <div ref={line1Ref}>
            <h2
              className="font-display font-extrabold uppercase leading-[0.82] tracking-tight w-full"
              style={{ fontSize: 'clamp(4rem, 11.5vw, 13rem)', color: '#fff' }}
            >
              SRIKANTH
            </h2>
          </div>
        </div>

        <div className="overflow-hidden">
          <div ref={line2Ref}>
            <h2
              className="font-display font-extrabold uppercase leading-[0.82] tracking-tight w-full"
              style={{
                fontSize: 'clamp(4rem, 11.5vw, 13rem)',
                // Second line offset + lime accent on last word
                color: 'transparent',
                WebkitTextStroke: '1.5px rgba(255,255,255,0.25)',
                marginLeft: 'clamp(1rem, 8vw, 9rem)',
              }}
            >
              AMBERISH
            </h2>
          </div>
        </div>
      </div>

      {/* ── Meta row ─────────────────────────────────────────────────────── */}
      <div
        ref={metaRef}
        className="px-6 md:px-12 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.3em]"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            UX Designer
          </span>
          <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.3em]"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            13+ Years
          </span>
          <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.3em]"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            Enterprise · AI · Banking · Telecom
          </span>
        </div>

        {/* Lime availability dot */}
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: '#9FCC2E' }}
          />
          <span
            className="font-mono text-[10px] uppercase tracking-widest"
            style={{ color: '#9FCC2E' }}
          >
            Available for work
          </span>
        </div>
      </div>

      {/* ── Divider ───────────────────────────────────────────────────────── */}
      <div
        ref={dividerRef}
        className="mx-6 md:mx-12"
        style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }}
      />

      {/* ── Bottom bar ────────────────────────────────────────────────────── */}
      <div
        ref={bottomRef}
        className="px-6 md:px-12 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs"
        style={{ color: 'rgba(255,255,255,0.25)' }}
      >
        <span className="font-mono uppercase tracking-widest">
          © 2025 Srikanth Amberish — All rights reserved
        </span>

        <div className="flex items-center gap-6 font-mono uppercase tracking-widest">
          {['LinkedIn', 'Dribbble', 'Email'].map(link => (
            <a
              key={link}
              href="#"
              className="transition-colors duration-200 hover:text-white"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
