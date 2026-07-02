import React from 'react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import ScrollFloat from './ScrollFloat';

export const Process: React.FC = () => {
  return (
    <div className="relative w-full bg-[#1a1c1a] text-text-primary flex flex-col items-center">
      {/* Grid Background */}
      <div className="absolute inset-0 pointer-events-none flex w-full overflow-hidden" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className={`flex-1 h-full ${i !== 6 ? 'border-r border-[#ffffff0a]' : ''}`} />
        ))}
      </div>

      <div className="w-full px-4 md:px-12 py-20 md:py-32 relative z-10 max-w-7xl mx-auto">
        <p className="font-sans text-sm md:text-base text-white/70 mb-4 tracking-tight">Strategy</p>
        <h2 className="font-display text-5xl md:text-7xl lg:text-[7vw] font-bold tracking-tighter uppercase text-white leading-[0.85]">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="top 85%"
            scrollEnd="bottom center"
            stagger={0.02}
            containerClassName="block"
          >
            How I approach
          </ScrollFloat>
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="top 85%"
            scrollEnd="bottom center"
            stagger={0.02}
            containerClassName="block ml-[10vw] mt-2"
          >
            every project?
          </ScrollFloat>
        </h2>
      </div>
      <div className="w-full relative z-10 max-w-7xl mx-auto px-4 md:px-12">
          <ScrollStack
            itemDistance={50}
            itemScale={0.05}
            itemStackDistance={20}
            stackPosition="15%"
            scaleEndPosition="5%"
            baseScale={0.8}
            scaleDuration={0.6}
            rotationAmount={0}
            blurAmount={8}
            useWindowScroll={true}
          >
            <ScrollStackItem itemClassName="bg-[#0E402D] text-white border border-white/10">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-sm font-mono tracking-widest mb-4 opacity-70 border-b border-white/20 pb-4">01 // RESEARCH</h3>
                  <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none mb-6">Discover <br/>& Empathize</h2>
                  <p className="text-lg md:text-xl opacity-90 max-w-xl">Deep diving into user behaviors, motivations, and the core problem space before jumping into solutions.</p>
                </div>
                <div className="flex gap-4 opacity-80 font-mono text-sm uppercase mt-4">
                  <span>Interviews</span>
                  <span>Surveys</span>
                  <span>Audits</span>
                </div>
              </div>
            </ScrollStackItem>
            <ScrollStackItem itemClassName="bg-[#1f2a24] text-white border border-surface-strong/20">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-sm font-mono tracking-widest mb-4 opacity-70 border-b border-white/20 pb-4">02 // DEFINE</h3>
                  <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none mb-6">Synthesis <br/>& Strategy</h2>
                  <p className="text-lg md:text-xl opacity-90 max-w-xl">Translating raw data into actionable insights, mapping user journeys, and setting product vision bounds.</p>
                </div>
                <div className="flex gap-4 opacity-80 font-mono text-sm uppercase mt-4">
                  <span>Personas</span>
                  <span>Journey Maps</span>
                  <span>KPIs</span>
                </div>
              </div>
            </ScrollStackItem>
            <ScrollStackItem itemClassName="bg-[#295135] text-white border border-white/10">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-sm font-mono tracking-widest mb-4 opacity-70 border-b border-white/20 pb-4">03 // DESIGN</h3>
                  <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none mb-6">Ideation <br/>& Prototyping</h2>
                  <p className="text-lg md:text-xl opacity-90 max-w-xl">Crafting structural wireframes, interactive flows, and polished interfaces that feel seamless and delightful.</p>
                </div>
                <div className="flex gap-4 opacity-90 font-mono text-sm uppercase mt-4">
                  <span>Wireframes</span>
                  <span>UI Design</span>
                  <span>Prototypes</span>
                </div>
              </div>
            </ScrollStackItem>
            <ScrollStackItem itemClassName="bg-[#9FCC2E] text-black">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-sm font-mono tracking-widest mb-4 opacity-70 border-b border-black/20 pb-4">04 // VALIDATE</h3>
                  <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none mb-6">Testing <br/>& Iteration</h2>
                  <p className="text-lg md:text-xl opacity-90 max-w-xl">Putting the designs in front of real users, gathering feedback, and refining the experience to perfection.</p>
                </div>
                <div className="flex gap-4 opacity-80 font-mono text-sm uppercase mt-4">
                  <span>Usability</span>
                  <span>A/B Testing</span>
                  <span>Handoff</span>
                </div>
              </div>
            </ScrollStackItem>
          </ScrollStack>
        </div>
    </div>
  );
};
