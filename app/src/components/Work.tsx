import { useRef, type ComponentType } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AGENTS, MORE, SHOWCASE, type Showcase } from '../data';
import AgentTraceViz from './viz/AgentTraceViz';
import MotorPilotViz from './viz/MotorPilotViz';
import TradingViz from './viz/TradingViz';
import Nl2SqlViz from './viz/Nl2SqlViz';
import ParallelViz from './viz/ParallelViz';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const VIZ: Record<Showcase['id'], ComponentType> = {
  agenttrace: AgentTraceViz,
  motorpilot: MotorPilotViz,
  trading: TradingViz,
  nl2sql: Nl2SqlViz,
  parallel: ParallelViz,
};

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.utils.toArray<HTMLElement>('.show', root.current).forEach((el) => {
        const text = el.querySelectorAll('.show-text > *');
        const viz = el.querySelector('.show-viz');
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%', once: true } });
        tl.from(viz, { y: 60, opacity: 0, rotateX: 8, duration: 1, ease: 'power3.out' }).from(
          text,
          { y: 24, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' },
          0.1,
        );
      });
      gsap.from('.more-row', {
        scrollTrigger: { trigger: '.more', start: 'top 80%', once: true },
        y: 20,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
      });
    },
    { scope: root },
  );

  return (
    <section className="section work wrap" id="work" aria-labelledby="work-title" ref={root}>
      <p className="eyebrow">Fig. 02 — Selected work</p>
      <h2 id="work-title">
        Things I built <span className="dim">to see how they actually behave.</span>
      </h2>

      <div className="shows">
        {SHOWCASE.map((p, i) => {
          const Viz = VIZ[p.id];
          return (
            <article className={`show ${i % 2 ? 'flip' : ''}`} key={p.id} aria-labelledby={`show-${p.id}`}>
              <div className="show-text">
                <p className="show-idx">
                  <span>{String(i + 1).padStart(2, '0')}</span> / {String(SHOWCASE.length).padStart(2, '0')} · {p.kicker}
                </p>
                <h3 id={`show-${p.id}`} className="show-title">
                  {p.title}
                </h3>
                <p className="show-sum">{p.summary}</p>
                <ul className="show-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <dl className="show-nums">
                  {p.numbers.map((n) => (
                    <div key={n.label}>
                      <dt>{n.value}</dt>
                      <dd>{n.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="show-foot">
                  <ul className="chips">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a className="show-link" href={p.href} target="_blank" rel="noopener">
                    View on GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div className="show-viz">
                <Viz />
              </div>
            </article>
          );
        })}
      </div>

      <div className="more">
        <div className="more-col">
          <h3 className="more-h">Also built</h3>
          <ul>
            {MORE.map((m) => (
              <li className="more-row" key={m.title}>
                <a href={m.href} target="_blank" rel="noopener">
                  <span className="kicker">{m.kicker}</span>
                  <span className="nm">{m.title}</span>
                  <span className="nt">{m.body}</span>
                  <span className="arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="more-col">
          <h3 className="more-h">
            Agent lab{' '}
            <a href="https://github.com/princy2352/AI-Agents" target="_blank" rel="noopener" className="link">
              ★ 5 · repository ↗
            </a>
          </h3>
          <ul className="agent-grid">
            {AGENTS.map((a) => (
              <li className="more-row" key={a.name}>
                <a href={a.href} target="_blank" rel="noopener" title={a.note}>
                  <span className="nm">{a.name}</span>
                  <span className="nt">{a.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
