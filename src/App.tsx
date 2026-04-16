import { lazy, Suspense } from 'react';
import Hero from './components/Hero';
import Problem from './components/Problem';
import MobileBottomBar from './components/MobileBottomBar';

// Lazy-load below-fold sections for fast first paint
const Workflow = lazy(() => import('./components/Workflow'));
const Modules = lazy(() => import('./components/Modules'));
const PosDemoSection = lazy(() => import('./components/PosDemoSection'));
const Pricing = lazy(() => import('./components/Pricing'));
const Timeline = lazy(() => import('./components/Timeline'));
const Trust = lazy(() => import('./components/Trust'));
const FAQ = lazy(() => import('./components/FAQ'));
const FinalCTA = lazy(() => import('./components/FinalCTA'));

const SectionFallback = () => (
  <div className="h-[60vh] flex items-center justify-center bg-midnight">
    <div className="size-8 rounded-full border-2 border-ivory/20 border-t-lime animate-spin" />
  </div>
);

export default function App() {
  return (
    <main className="min-h-screen antialiased">
      <Hero />
      <Problem />
      <Suspense fallback={<SectionFallback />}>
        <Workflow />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Modules />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <PosDemoSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Pricing />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Timeline />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Trust />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <FinalCTA />
      </Suspense>
      <MobileBottomBar />
    </main>
  );
}
