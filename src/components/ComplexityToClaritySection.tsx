import React, { useRef, useLayoutEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const C = {
  black:  '#000000',
  deep:   '#0D2B1D',
  forest: '#1E3A28',
  muted:  '#4A5240',
  lime:   '#9FCC2E',
  white:  '#FFFFFF',
  cream:  '#F4F1EA',
  ink:    '#111111',
  dimText:'#6A6A5A',
  border: '#E2DED4',
};

const VIDEO_COMPLEXITY = '/assets/Enterprise-Transformation-1-1.mp4';
const VIDEO_CLARITY    = '/assets/clear.mp4';

// ─── Accordion item data ──────────────────────────────────────────────────────
const complexItems = [
  { id: 1, label: 'Enterprise Systems Chaos',
    detail: 'Multiple disconnected platforms, no single source of truth. Users context-switch 12+ times per task, losing cognitive thread each time.' },
  { id: 2, label: 'Stakeholder Misalignment',
    detail: 'Business, tech, and design each have a different mental model of the product. The gap compounds with every sprint.' },
  { id: 3, label: 'Legacy Migration Debt',
    detail: '20-year-old workflows bolted onto modern interfaces. The UX inherits decades of workarounds users have learned to hate.' },
  { id: 4, label: 'Invisible Decision Friction',
    detail: "Data exists but isn\u2019t surfaced at decision time. Users default to gut feel because the right info is three screens away." },
];

const clarityItems = [
  { id: 1, label: 'Research & Discovery',
    detail: 'Deep ethnographic research, behavioral analytics, and stakeholder interviews surface the real problem beneath the stated one.' },
  { id: 2, label: 'Systems Thinking & Strategy',
    detail: 'Map every touchpoint, dependency, and user mental model. Design the information architecture before touching pixels.' },
  { id: 3, label: 'Rapid Concept to Prototype',
    detail: 'AI-augmented ideation produces 20 directions in days. Three are stress-tested. One ships — validated, not assumed.' },
  { id: 4, label: 'Measure, Iterate, Deliver',
    detail: 'Usability tests, A/B experiments, and live metrics close the loop. Every release improves the baseline.' },
];

const projects = [
  { idx: '01', title: 'Enterprise Banking Platform',   role: 'UX Design · Systems Design',       year: '2024', metric: '↑ 62% task completion', bg: C.deep },
  { idx: '02', title: 'AI-Powered Ops Dashboard',      role: 'Product Design · Data Vis',        year: '2023', metric: '↓ 55% cognitive load',  bg: C.forest },
  { idx: '03', title: 'Employee Experience Redesign',  role: 'Service Design · Design System',   year: '2023', metric: '↑ 88% adoption rate',   bg: C.muted },
  { idx: '04', title: 'Telecom Self-Service Portal',   role: 'UX Research · Interaction Design', year: '2022', metric: '↓ 48% drop-off',        bg: C.ink },
];

// ─── Accordion component ──────────────────────────────────────────────────────
interface AccordionItem { id: number; label: string; detail: string; }

const Accordion: React.FC<{
  items: AccordionItem[];
  theme: 'dark' | 'light';
}> = ({ items, theme }) => {
  const [open, setOpen] = useState<number | null>(null);

  const isDark = theme === 'dark';
  const bg        = isDark ? 'rgba(255,255,255,0.04)' : C.white;
  const bgOpen    = isDark ? C.deep                   : `${C.lime}12`;
  const textLabel = isDark ? C.white                  : C.ink;
  const textDetail= isDark ? 'rgba(255,255,255,0.6)'  : C.dimText;
  const borderCol = isDark ? 'rgba(255,255,255,0.08)' : C.border;
  const iconBg    = isDark ? C.lime                   : C.ink;
  const iconColor = isDark ? C.black                  : C.lime;

  return (
    <div className="flex flex-col gap-2 w-full">
      {items.map((item, i) => {
        const isOpen = open === item.id;
        return (
          <div
            key={item.id}
            className="rounded-xl overflow-hidden cursor-default transition-colors duration-300"
            style={{ border: `1px solid ${borderCol}`, background: isOpen ? bgOpen : bg }}
            onMouseEnter={() => setOpen(item.id)}
            onMouseLeave={() => setOpen(null)}
          >
            {/* Row */}
            <div className="flex items-center justify-between px-5 py-4 gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[10px] tracking-widest shrink-0" style={{ color: C.lime }}>
                  0{i + 1}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest font-semibold truncate" style={{ color: textLabel }}>
                  {item.label}
                </span>
              </div>
              {/* Arrow button */}
              <div
                className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-300"
                style={{ background: iconBg, transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </div>
            </div>

            {/* Expandable detail */}
            <div
              className="overflow-hidden transition-all duration-500"
              style={{ maxHeight: isOpen ? '120px' : '0px', opacity: isOpen ? 1 : 0 }}
            >
              <p className="px-5 pb-5 text-sm font-light leading-relaxed" style={{ color: textDetail }}>
                {item.detail}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── Split layout: sticky video left + accordion right ───────────────────────
const SplitSection: React.FC<{
  theme: 'dark' | 'light';
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  items: AccordionItem[];
  counter: string;
  sectionLabel: string;
  videoSrc: string;
  scrollerEl: HTMLDivElement | null;
}> = ({ theme, eyebrow, title, titleAccent, subtitle, items, counter, sectionLabel, videoSrc, scrollerEl }) => {
  const sectionRef  = useRef<HTMLElement>(null);
  const videoRef    = useRef<HTMLVideoElement>(null);
  const rightRef    = useRef<HTMLDivElement>(null);

  const isDark = theme === 'dark';
  const bg        = isDark ? C.black  : C.cream;
  const titleColor= isDark ? C.white  : C.ink;
  const subColor  = isDark ? 'rgba(255,255,255,0.55)' : C.dimText;
  const eyebrowC  = isDark ? C.lime   : C.dimText;
  const borderC   = isDark ? 'rgba(255,255,255,0.08)' : C.border;
  const counterC  = isDark ? 'rgba(255,255,255,0.2)'  : `${C.ink}30`;

  // Animate right panel items on scroll
  useLayoutEffect(() => {
    if (!scrollerEl || !rightRef.current) return;
    const children = rightRef.current.querySelectorAll('.anim-child');
    const ctx = gsap.context(() => {
      gsap.from(children, {
        y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: {
          trigger: rightRef.current,
          scroller: scrollerEl,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });
    return () => ctx.revert();
  }, [scrollerEl]);

  return (
    <section
      ref={sectionRef}
      className="w-full"
      style={{ background: bg }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row min-h-screen">

        {/* ── LEFT: sticky video ──────────────────────────────────────────── */}
        <div className="w-full md:w-[52%] md:sticky md:top-0 md:h-screen overflow-hidden shrink-0 relative">
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay muted loop playsInline
            className="w-full h-full object-cover"
            style={{ minHeight: '320px' }}
          />
          {/* Subtle gradient overlay for readability */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: isDark
                ? 'linear-gradient(to right, rgba(0,0,0,0.3) 0%, transparent 60%)'
                : 'linear-gradient(to right, rgba(0,0,0,0.15) 0%, transparent 60%)',
            }}
          />
          {/* Bottom counter */}
          <div className="absolute bottom-6 left-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full" style={{ background: C.lime }} />
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">
              {sectionLabel}
            </span>
            <span className="font-mono text-[10px] text-white/30 ml-2">{counter}</span>
          </div>
        </div>

        {/* ── RIGHT: scrollable content ───────────────────────────────────── */}
        <div
          ref={rightRef}
          className="w-full md:w-[48%] flex flex-col justify-center px-8 md:px-12 py-16 md:py-24 gap-8"
          style={{ borderLeft: `1px solid ${borderC}` }}
        >
          <div className="anim-child">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4" style={{ color: eyebrowC }}>
              {eyebrow}
            </p>
            <h2
              className="font-display font-extrabold uppercase tracking-tight leading-[0.85]"
              style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', color: titleColor }}
            >
              {title}
              {titleAccent && (
                <><br /><span style={{ color: C.lime }}>{titleAccent}</span></>
              )}
            </h2>
          </div>

          <p className="anim-child text-base font-light leading-relaxed max-w-md" style={{ color: subColor }}>
            {subtitle}
          </p>

          <div className="anim-child">
            <Accordion items={items} theme={theme} />
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Tilt project card ────────────────────────────────────────────────────────
const TiltCard: React.FC<{ p: typeof projects[0] }> = ({ p }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current; const glow = glowRef.current;
    if (!el || !glow) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - r.left - r.width  / 2;
    const dy = e.clientY - r.top  - r.height / 2;
    gsap.to(el,   { rotateX: (dy / (r.height/2)) * 7, rotateY: -(dx / (r.width/2)) * 7, duration: 0.3, ease: 'power2.out', overwrite: true });
    const gx = ((e.clientX - r.left) / r.width)  * 100;
    const gy = ((e.clientY - r.top)  / r.height) * 100;
    gsap.to(glow, { background: `radial-gradient(circle at ${gx}% ${gy}%, ${C.lime}28 0%, transparent 65%)`, duration: 0.3, overwrite: true });
  }, []);

  const onLeave = useCallback(() => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'back.out(1.4)' });
    gsap.to(glowRef.current, { opacity: 0, duration: 0.3 });
  }, []);

  const onEnter = useCallback(() => { gsap.to(glowRef.current, { opacity: 1, duration: 0.3 }); }, []);

  return (
    <div
      ref={cardRef}
      className="project-card group relative flex flex-col justify-between p-8 rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: p.bg, minHeight: 260, transformStyle: 'preserve-3d', willChange: 'transform' }}
      onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}
    >
      <div ref={glowRef} className="absolute inset-0 pointer-events-none rounded-2xl z-0" style={{ opacity: 0 }} />
      <div className="relative z-10 flex justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>{p.idx}</span>
        <span className="font-mono text-[10px] tracking-widest"           style={{ color: 'rgba(255,255,255,0.3)' }}>{p.year}</span>
      </div>
      <div className="relative z-10 mt-auto pt-6">
        <p className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>{p.role}</p>
        <h3 className="font-display font-bold uppercase tracking-tight leading-none mb-4"
          style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', color: C.white }}>{p.title}</h3>
        <span className="inline-flex items-center px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider"
          style={{ background: `${C.lime}20`, color: C.lime, border: `1px solid ${C.lime}35` }}>{p.metric}</span>
      </div>
      {/* Corner arrow appears on hover */}
      <div className="absolute bottom-7 right-7 z-10 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300" style={{ color: C.lime }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
      </div>
      <div className="absolute inset-0 rounded-2xl pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ border: `1px solid ${C.lime}40` }} />
    </div>
  );
};

// ─── Props & Main ─────────────────────────────────────────────────────────────
interface Props { onBack: () => void; scrollerEl: HTMLDivElement | null; }

export const ComplexityToClaritySection: React.FC<Props> = ({ scrollerEl }) => {
  const projectsRef = useRef<HTMLDivElement>(null);

  // Project cards scroll-in
  useLayoutEffect(() => {
    if (!scrollerEl || !projectsRef.current) return;
    const cards = projectsRef.current.querySelectorAll('.project-card') as NodeListOf<HTMLElement>;
    if (!cards.length) return;
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 60, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: projectsRef.current, scroller: scrollerEl, start: 'top 82%', toggleActions: 'play none none reverse' },
      });
    });
    return () => ctx.revert();
  }, [scrollerEl]);

  return (
    <div className="w-full" style={{ background: C.black }}>

      <SplitSection
        theme="dark"
        eyebrow="The Problem Space"
        title="When Complexity"
        titleAccent="Wins"
        subtitle="Enterprise systems rarely fail because of technology. They fail when people can't understand them — and no one owns fixing that gap."
        items={complexItems}
        counter="01 / 02"
        sectionLabel="Complexity"
        videoSrc={VIDEO_COMPLEXITY}
        scrollerEl={scrollerEl}
      />

      {/* Divider */}
      <div className="w-full flex flex-col items-center py-16" style={{ background: `linear-gradient(to bottom, ${C.black}, ${C.cream})` }}>
        <div style={{ width: 1, height: 80, background: `linear-gradient(to bottom, rgba(255,255,255,0.1), ${C.lime})` }} />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] px-6 py-2.5 rounded-full" style={{ background: C.lime, color: C.black }}>
          My Process
        </span>
        <div style={{ width: 1, height: 80, background: `linear-gradient(to bottom, ${C.lime}, ${C.border})` }} />
      </div>

      <SplitSection
        theme="light"
        eyebrow="The Solution"
        title="Turning it into"
        titleAccent="Clarity"
        subtitle="Six steps. One outcome: products people actually understand, trust, and come back to. Structured design thinking meets AI-augmented delivery."
        items={clarityItems}
        counter="02 / 02"
        sectionLabel="Clarity"
        videoSrc={VIDEO_CLARITY}
        scrollerEl={scrollerEl}
      />

      {/* ── Projects — extra pb so footer peeks out as you scroll ─────────── */}
      <section className="w-full pt-24 pb-16 px-6 md:px-12" style={{ background: C.cream }}>
        <div ref={projectsRef} className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4" style={{ color: C.dimText }}>Selected Work</p>
              <h2 className="font-display font-extrabold uppercase leading-[0.85] tracking-tight"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', color: C.ink }}>
                Results<br /><span style={{ color: C.lime }}>that speak.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm font-light leading-relaxed" style={{ color: C.dimText }}>
              Four production examples of the complexity&nbsp;&rarr;&nbsp;clarity transformation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ perspective: '1200px' }}>
            {projects.map(p => <TiltCard key={p.idx} p={p} />)}
          </div>
          <div className="mt-12 flex justify-center">
            <button
              className="group flex items-center gap-3 font-mono text-xs uppercase tracking-widest px-8 py-4 rounded-full border-2 transition-all duration-300"
              style={{ borderColor: C.ink, color: C.ink }}
              onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.background = C.ink; e.currentTarget.style.color = C.lime; }}
              onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.ink; }}
            >
              View all case studies
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform duration-200">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          REVEAL FOOTER — in normal flow, revealed as projects scrolls away
      ══════════════════════════════════════════════════════════════════════ */}
      <footer className="w-full overflow-hidden relative" style={{ background: C.black }}>

        {/* Radial depth glows */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse at 8% 100%, ${C.deep}90 0%, transparent 55%),
                       radial-gradient(ellipse at 92% 10%, ${C.forest}40 0%, transparent 50%)`
        }} />

        <div className="relative z-10 flex flex-col px-6 md:px-12 pt-12 pb-10 gap-8">

          {/* Top row: availability + socials */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.lime }} />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: C.lime }}>
                Available for new projects
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              {[
                { label: 'LinkedIn', href: '#' },
                { label: 'Dribbble', href: '#' },
                { label: 'Behance',  href: '#' },
                { label: 'Email',    href: 'mailto:hello@srikanth.design' },
              ].map(s => (
                <a key={s.label} href={s.href}
                  className="font-mono text-[10px] uppercase tracking-widest transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = C.lime)}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Big name — the hero moment */}
          <div className="flex flex-col overflow-hidden" style={{ lineHeight: 0.82 }}>
            <h2
              className="font-display font-extrabold uppercase tracking-tight w-full"
              style={{ fontSize: 'clamp(3.2rem, 10vw, 11rem)', color: C.white }}
            >
              SRIKANTH
            </h2>
            <h2
              className="font-display font-extrabold uppercase tracking-tight w-full"
              style={{
                fontSize: 'clamp(3.2rem, 10vw, 11rem)',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255,255,255,0.15)',
                marginLeft: 'clamp(1rem, 6vw, 7rem)',
              }}
            >
              AMBERISH
            </h2>
          </div>

          {/* Bottom bar */}
          <div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 pt-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
          >
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.2)' }}>
              © 2025 Srikanth Amberish — UX Designer · 13+ yrs
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.12)' }}>
              Enterprise · AI · Banking · Telecom
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
