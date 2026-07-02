import React, { useRef, useLayoutEffect, useState, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ComplexityToClaritySection } from './ComplexityToClaritySection';

gsap.registerPlugin(ScrollTrigger);

export const ClarityPerformance: React.FC = () => {
  const containerRef  = useRef<HTMLDivElement>(null);
  const plusRef       = useRef<HTMLDivElement>(null);

  const [revealed, setRevealed]     = useState(false);
  const [scrollerEl, setScrollerEl] = useState<HTMLDivElement | null>(null);
  const savedScrollY = useRef(0);
  // Ref to the inner scroll div (separate from the outer overlay)
  const scrollDivRef = useRef<HTMLDivElement | null>(null);

  // ── Pinned zoom ───────────────────────────────────────────────────────────
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: true,
          pin: true,
          onLeave: () => {
            savedScrollY.current = window.scrollY;
            setRevealed(true);
          },
        },
      }).to(plusRef.current, { scale: 150, duration: 1, ease: 'power2.in' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Callback ref — fires synchronously when the overlay DOM node is created.
  // This means scrollerEl is ready in the SAME render as the overlay mount,
  // eliminating the extra render + rAF hop that caused the delay.
  const overlayCallbackRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      // Kick entrance animation immediately
      gsap.fromTo(node,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }
      );
      setScrollerEl(node);

      // Exit back to home when user scrolls up past the top of the overlay
      let lastY = 0;
      const onWheel = (e: WheelEvent) => {
        if (node.scrollTop === 0 && e.deltaY < 0) {
          node.removeEventListener('wheel', onWheel);
          node.removeEventListener('touchstart', onTouchStart);
          node.removeEventListener('touchmove', onTouchMove);
          gsap.to(node, {
            opacity: 0, y: 8, duration: 0.3, ease: 'power2.in',
            onComplete: () => {
              setRevealed(false);
              setScrollerEl(null);
              requestAnimationFrame(() =>
                window.scrollTo({ top: savedScrollY.current, behavior: 'instant' })
              );
            },
          });
        }
      };
      const onTouchStart = (e: TouchEvent) => { lastY = e.touches[0].clientY; };
      const onTouchMove  = (e: TouchEvent) => {
        const dy = e.touches[0].clientY - lastY;
        if (node.scrollTop === 0 && dy > 8) {
          node.removeEventListener('wheel', onWheel);
          node.removeEventListener('touchstart', onTouchStart);
          node.removeEventListener('touchmove', onTouchMove);
          gsap.to(node, {
            opacity: 0, y: 8, duration: 0.3, ease: 'power2.in',
            onComplete: () => {
              setRevealed(false);
              setScrollerEl(null);
              requestAnimationFrame(() =>
                window.scrollTo({ top: savedScrollY.current, behavior: 'instant' })
              );
            },
          });
        }
        lastY = e.touches[0].clientY;
      };

      node.addEventListener('wheel',      onWheel,      { passive: true });
      node.addEventListener('touchstart', onTouchStart, { passive: true });
      node.addEventListener('touchmove',  onTouchMove,  { passive: true });
    } else {
      setScrollerEl(null);
    }
  }, []);

  const handleBack = useCallback(() => {
    const el = scrollerEl;
    if (el) {
      gsap.to(el, {
        opacity: 0, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          setRevealed(false);
          setScrollerEl(null);
          requestAnimationFrame(() => {
            window.scrollTo({ top: savedScrollY.current, behavior: 'instant' });
          });
        },
      });
    } else {
      setRevealed(false);
    }
  }, [scrollerEl]);

  return (
    <>
      {/* ── Pinned zoom section ───────────────────────────────────────────── */}
      <div
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden bg-surface-base flex items-center justify-center"
      >
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center pointer-events-none z-10 font-display text-[14vw] md:text-[6vw] lg:text-[7vw] font-bold text-white uppercase tracking-tighter leading-none whitespace-nowrap">
          <span className="md:mr-[3vw] mb-[2vw] md:mb-0">Complexity</span>
          <div ref={plusRef} className="text-surface-strong flex items-center justify-center relative z-10 leading-none">
            <svg width="0.8em" height="0.8em" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 9V1H15V9H23V15H15V23H9V15H1V9H9Z" />
            </svg>
          </div>
          <span className="md:ml-[3vw] mt-[2vw] md:mt-0">Clarity</span>
        </div>
      </div>

      {/* ── Overlay ───────────────────────────────────────────────────────── */}
      {revealed && (
        <div
          ref={overlayCallbackRef}
          data-lenis-prevent
          className="fixed inset-0 z-[9999]"
          style={{ background: '#000', opacity: 0 }}
        >
          {/* Footer sits behind — absolute bottom-0 inside the fixed overlay */}
          <OverlayFooter />

          {/* Scrollable content layer on top */}
          <div
            className="absolute inset-0 overflow-y-auto overflow-x-hidden"
            style={{ WebkitOverflowScrolling: 'touch' }}
            ref={el => {
              // Pass the scroll div to scrollerEl via the callback ref
              if (el && scrollerEl !== el) setScrollerEl(el as HTMLDivElement);
            }}
          >
            <StickyBack onBack={handleBack} />
            <ComplexityToClaritySection
              onBack={handleBack}
              scrollerEl={scrollerEl}
            />
          </div>
        </div>
      )}
    </>
  );
};

// ── Sticky nav bar ────────────────────────────────────────────────────────────
const StickyBack: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = barRef.current?.closest('[data-lenis-prevent]') as HTMLElement | null;
    if (!scroller) return;
    const onScroll = () => setScrolled(scroller.scrollTop > 40);
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      className="sticky top-0 z-50 w-full flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-4 py-2.5 rounded-full border transition-all duration-300"
        style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)' }}
        onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
          e.currentTarget.style.background = '#9FCC2E';
          e.currentTarget.style.borderColor = '#9FCC2E';
          e.currentTarget.style.color = '#000';
        }}
        onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
          e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
        }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M5 12l7 7M5 12l7-7" />
        </svg>
        Back to home
      </button>
      <span className="font-display font-bold text-sm tracking-tighter" style={{ color: 'rgba(255,255,255,0.4)' }}>
        CHK
      </span>
    </div>
  );
};
