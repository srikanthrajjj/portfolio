/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { SmoothScroll } from './components/SmoothScroll';
import { ClarityPerformance } from './components/ClarityPerformance';
import { RevealFooter } from './components/RevealFooter';

export default function App() {
  return (
    <div className="bg-surface-base text-text-secondary min-h-screen">
      <SmoothScroll />
      <Hero />
      <Process />
      <ClarityPerformance />
      <RevealFooter />
    </div>
  );
}
