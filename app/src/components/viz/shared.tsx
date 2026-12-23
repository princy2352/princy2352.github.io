import { useEffect, useRef, useState, type ReactNode } from 'react';

/** True while the element is on screen. Animations pause when it isn't. */
export function useInView<T extends Element>(margin = '0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin, threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** requestAnimationFrame clock that runs only while `active`, looping every `period` ms. */
export function useLoopClock(active: boolean, period: number) {
  const [t, setT] = useState(prefersReducedMotion() ? period * 0.999 : 0);
  const start = useRef<number | null>(null);
  const acc = useRef(0);
  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    let raf = 0;
    start.current = null;
    const step = (now: number) => {
      if (start.current === null) start.current = now - acc.current;
      const el = (now - start.current) % period;
      acc.current = el;
      setT(el);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, period]);
  return t;
}

export function Screen({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`screen ${className}`}>
      <div className="screen-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="screen-title">{title}</span>
        <span className="live" aria-hidden="true">
          <i /> live
        </span>
      </div>
      <div className="screen-body">{children}</div>
    </div>
  );
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
