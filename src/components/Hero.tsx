import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Waves from './Waves';
import BubbleMenu from './BubbleMenu';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef1 = useRef<HTMLHeadingElement>(null);
  const headlineRef2 = useRef<HTMLHeadingElement>(null);
  const headlineRef3 = useRef<HTMLHeadingElement>(null);
  const statsRef     = useRef<HTMLDivElement>(null);
  const bottomRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Stats bar: simple fade up
    tl.fromTo(
      statsRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      0
    );

    // Each headline line: slide up from a clipped container, staggered by line
    const lines = [headlineRef1.current, headlineRef2.current, headlineRef3.current];
    lines.forEach((line, i) => {
      if (!line) return;
      tl.fromTo(
        line,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1 },
        0.15 + i * 0.12   // each line slightly after the previous
      );
    });

    // Footer: fade up after headlines settle
    tl.fromTo(
      bottomRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      0.6
    );
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-6 py-6 md:px-12 md:py-10">
      <Waves 
        lineColor="rgba(255, 255, 255, 0.3)" 
        backgroundColor="transparent" 
        waveSpeedX={0.03}
        waveSpeedY={0.01}
        waveAmpX={30}
        waveAmpY={15}
        friction={0.9}
        tension={0.01}
        maxCursorMove={120}
        xGap={14}
        yGap={36}
      />
      
      {/* Header handled by BubbleMenu */}
      <BubbleMenu
        logo={<span className="font-display font-bold text-xl tracking-tighter text-text-primary px-3">SRIKANTH AMBERISH</span>}
        useFixedPosition={true}
        menuBg="var(--color-text-secondary)"
        menuContentColor="var(--color-text-primary)"
        items={[
          {
            label: 'home',
            href: '#',
            ariaLabel: 'Home',
            rotation: -8,
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          },
          {
            label: 'about',
            href: '#',
            ariaLabel: 'About',
            rotation: 8,
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          },
          {
            label: 'projects',
            href: '#',
            ariaLabel: 'Projects',
            rotation: 8,
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          },
          {
            label: 'blog',
            href: '#',
            ariaLabel: 'Blog',
            rotation: 8,
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          },
          {
            label: 'contact',
            href: '#',
            ariaLabel: 'Contact',
            rotation: -8,
            hoverStyles: { bgColor: 'var(--color-surface-strong)', textColor: '#ffffff' }
          }
        ]}
      />

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col justify-center mt-12 md:mt-20">
        
        {/* Stats Row */}
        <div ref={statsRef} className="flex flex-col md:flex-row justify-between w-full border-b border-white/20 pb-4 mb-8 text-xs font-light tracking-wide uppercase">
          
            
        </div>

        {/* Headlines — each line slides up from behind a clip mask */}
        <div className="flex flex-col font-display uppercase font-extrabold tracking-tight mt-12 md:mt-24 w-full text-left">
          <div className="overflow-hidden leading-[0.85]">
            <h1 ref={headlineRef1} className="text-text-secondary text-[10.2vw] md:text-[8vw] leading-[0.9] w-full">
              TURNING COMPLEXITY
            </h1>
          </div>
          <div className="overflow-hidden leading-[0.85] mt-2 md:mt-4 ml-[5vw] md:ml-[15vw]">
            <h1 ref={headlineRef2} className="text-surface-strong text-[10.2vw] md:text-[8vw] leading-[0.9] w-full">
              INTO SOMETHING
            </h1>
          </div>
          <div className="overflow-hidden leading-[0.85] mt-2 md:mt-4">
            <h1 ref={headlineRef3} className="text-text-secondary text-[10.2vw] md:text-[8vw] leading-[0.9] w-full">
              USERS LOVE.
            </h1>
          </div>
        </div>
      </main>

      {/* Footer / About */}
      <footer ref={bottomRef} className="relative z-10 w-full flex flex-col md:flex-row justify-between items-end mt-12 md:mt-24 text-sm md:text-xs">
          <div className="mb-4 md:mb-0 flex flex-col gap-1">
              <span className="font-display font-bold text-white text-lg md:text-xl tracking-tight leading-none">
                Srikanth Amberish
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                UX Designer · 13+ yrs
              </span>
          </div>
          
          <div className="md:w-1/3 flex flex-col items-end text-right">
            <div className="text-white/80 font-light leading-relaxed mb-6 space-y-4">
                <p>I design digital products that turn complexity into clarity. For over 15 years, I've helped organizations across banking, telecom, enterprise, and emerging AI spaces create experiences that are intuitive, scalable, and trusted by users.</p>
                <p>My approach combines systems thinking, user-centered design, and AI-augmented workflows to uncover insights, accelerate iteration, and build products that solve real problems.</p>
            </div>
              <a href="#" className="font-medium hover:text-surface-strong transition-colors flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-strong rounded-sm p-1 -ml-1">
                  Learn more 
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                      <path d="M7 17L17 7M17 7H7M17 7V17"/>
                  </svg>
              </a>
          </div>
      </footer>
      
    </div>
  );
};
