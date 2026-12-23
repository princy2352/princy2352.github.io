import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { JOBS, type Job } from '../data';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Icon({ kind }: { kind: Job['tracks'][number]['icon'] }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'target':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <path d="M3 15c3 0 3-6 6-6s3 6 6 6 3-4 6-4" />
          <path d="M15 15c3 0 3-4 6-4" strokeDasharray="1.5 2.5" opacity=".5" transform="translate(0 3)" />
        </svg>
      );
    case 'judge':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <path d="M12 4v16M6 20h12M5 8h14" />
          <path d="M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z" />
        </svg>
      );
    case 'doc':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <path d="M6 3h8l4 4v14H6z" />
          <path d="M9 11h6M9 15h6M9 7h3" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3" />
          <rect x="8" y="8" width="8" height="8" rx="1" />
        </svg>
      );
    case 'pulse':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <path d="M3 12h4l2-6 4 12 2-6h6" />
        </svg>
      );
    case 'gear':
      return (
        <svg viewBox="0 0 24 24" {...p}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
        </svg>
      );
  }
}

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // rail fills as you scroll through the section
      gsap.fromTo(
        '.xp-rail-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 70%', scrub: reduce ? false : 0.4 },
        },
      );
      gsap.utils.toArray<HTMLElement>('.xp', root.current).forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 70%', onEnter: () => el.classList.add('lit'), onLeaveBack: () => el.classList.remove('lit') });
        if (reduce) return;
        gsap.from(el.querySelectorAll('.xp-card, .xp-impact > div, .xp-track'), {
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="section wrap" id="experience" aria-labelledby="exp-title" ref={root}>
      <p className="eyebrow">Fig. 03 — Experience</p>
      <h2 id="exp-title">
        Where the work shipped. <span className="dim">And what it moved.</span>
      </h2>

      <div className="xp-list">
        <div className="xp-rail" aria-hidden="true">
          <span className="xp-rail-fill" />
        </div>
        {JOBS.map((j) => (
          <article className="xp" key={j.org}>
            <div className="xp-when">
              <span className="xp-node" aria-hidden="true" />
              <span>{j.when}</span>
              <span className="dim">{j.where}</span>
            </div>
            <div className="xp-card">
              <header className="xp-head">
                <span className="xp-badge" aria-hidden="true">
                  {j.badge}
                </span>
                <div>
                  <h3>{j.role}</h3>
                  <p className="job-org">{j.org}</p>
                </div>
              </header>

              <dl className={`xp-impact n${j.impact.length}`}>
                {j.impact.map((m) => (
                  <div key={m.label}>
                    <dt>{m.value}</dt>
                    <dd>{m.label}</dd>
                  </div>
                ))}
              </dl>

              <div className={`xp-tracks n${j.tracks.length}`}>
                {j.tracks.map((tr) => (
                  <div className="xp-track" key={tr.name}>
                    <span className="xp-icon">
                      <Icon kind={tr.icon} />
                    </span>
                    <h4>{tr.name}</h4>
                    <ul>
                      {tr.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
