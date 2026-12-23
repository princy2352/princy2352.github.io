import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SplitText from './components/reactbits/SplitText';
import DecryptedText from './components/reactbits/DecryptedText';
import CountUp from './components/reactbits/CountUp';
import ShinyText from './components/reactbits/ShinyText';
import ScrollVelocity from './components/reactbits/ScrollVelocity';
import ExplodedView from './components/ExplodedView';
import Work from './components/Work';
import Experience from './components/Experience';
import { LINKS, MARQUEE, METRICS, TOOLBOX } from './data';

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  ['system', 'System'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['toolbox', 'Toolbox'],
  ['contact', 'Contact'],
] as const;

const FOCUS = ['fine-tuned LLMs', 'tool-using agents', 'forecasting platforms', 'evaluation harnesses', 'propensity models'];

function useLenis() {
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    // Text triggers are created after webfonts load, after the exploded view's pin
    // has been measured; re-sort and refresh so their start positions include the pin.
    let t = 0;
    document.fonts?.ready.then(() => {
      t = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 150);
    });
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // pin spacers change the page height; keep Lenis's scroll limit in sync
    const resync = () => l.resize();
    ScrollTrigger.addEventListener('refresh', resync);
    return () => {
      ScrollTrigger.removeEventListener('refresh', resync);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);
  return lenis;
}

function BostonClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/New_York' });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return <span>{t} EST</span>;
}

function FocusRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % FOCUS.length), 3200);
    return () => clearInterval(id);
  }, []);
  return (
    <DecryptedText
      key={i}
      text={FOCUS[i]}
      animateOn="view"
      sequential
      speed={28}
      revealDirection="start"
      characters="01ABCDEFabcdef<>/{}#"
      className="rot-on"
      encryptedClassName="rot-enc"
      parentClassName="rot"
    />
  );
}

export default function App() {
  const lenis = useLenis();
  const [copied, setCopied] = useState(false);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (lenis.current) lenis.current.scrollTo(target, { offset: -64, duration: 1.4 });
    else target.scrollIntoView();
    history.replaceState(null, '', `#${id}`);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };


  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <nav className="nav" aria-label="Primary">
        <div className="wrap nav-in">
          <a href="#top" className="mark" onClick={(e) => go(e, 'top')} aria-label="Princy Patel, back to top">
            <span className="mono-mark" aria-hidden="true">PP</span>
            Princy Patel
          </a>
          <ul>
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => go(e, id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <span className="status">
            <i aria-hidden="true" /> Open to roles<span className="hide-sm"> · Jan 2027</span>
          </span>
        </div>
      </nav>

      <main id="main">
        {/* ---------------- HERO ---------------- */}
        <header className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="wrap hero-in">
            <p className="eyebrow hero-meta">
              <span>Boston, MA</span>
              <span className="hide-sm">42.36° N, 71.06° W</span>
              <BostonClock />
            </p>

            <h1 className="hero-name">
              <SplitText text="Princy" tag="span" className="hn-line" effect="rise" splitType="chars" delay={40} duration={0.9} trigger="load" mask textAlign="left" />
              <SplitText text="Patel." tag="span" className="hn-line accent-last" effect="rise" splitType="chars" delay={40} duration={0.9} trigger="load" mask textAlign="left" />
            </h1>

            <div className="hero-copy">
              <p className="lede">
                I build machine learning systems end to end, from the feature pipeline to the endpoint. Lately that means{' '}
                <FocusRotator />.
              </p>
              <p className="sub">
                Most recently at Fidelity Investments. MS at Northeastern, December 2026.
              </p>
              <div className="ctas">
                  <a className="btn btn-solid" href={LINKS.resume} target="_blank" rel="noopener">
                    Résumé <span aria-hidden="true">↗</span>
                  </a>
                  <button className="btn" onClick={copy} type="button">
                    {copied ? 'Copied ✓' : LINKS.email}
                  </button>
                <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noopener">
                  GitHub
                </a>
                <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </div>
            </div>

            <a className="scroll-cue" href="#system" onClick={(e) => go(e, 'system')}>
              <ShinyText text="Scroll to take it apart" speed={3} color="#7d838c" shineColor="#f3f1ec" />
              <span aria-hidden="true" className="cue-line" />
            </a>
          </div>
        </header>

        {/* ---------------- EXPLODED VIEW ---------------- */}
        <ExplodedView />

        {/* ---------------- METRICS ---------------- */}
        <section className="metrics wrap" aria-label="Results">
          {METRICS.map((m) => (
            <div className="metric" key={m.label}>
              <span className="m-val">
                {m.prefix}
                <CountUp to={m.to} from={m.from ?? 0} decimals={m.decimals} separator={m.separator ?? ''} duration={1.8} />
                {m.suffix}
              </span>
              <span className="m-label">{m.label}</span>
              <span className="m-src">{m.src}</span>
            </div>
          ))}
        </section>

        <div className="marquee" aria-hidden="true">
          <ScrollVelocity
            texts={[MARQUEE.join('  ·  ') + '  ·  ']}
            velocity={40}
            numCopies={4}
            className="mq-text"
            fadeEdges
          />
        </div>

        {/* ---------------- WORK ---------------- */}
        <Work />

        {/* ---------------- EXPERIENCE ---------------- */}
        <Experience />
        <section className="wrap about-wrap" aria-label="Background">
          <div className="about">
            <p className="eyebrow">Background</p>
            <p>
              I came to machine learning through instrumentation and control engineering, where the job is measuring a physical process well
              enough to steer it. That stuck. I treat a model like an instrument: if you can't calibrate it, inspect it or put it in front of a
              real decision, it isn't finished. So I spend as much time on evaluation, attribution and the serving path as on the model itself.
            </p>
          </div>
        </section>

        {/* ---------------- TOOLBOX ---------------- */}
        <section className="section wrap" id="toolbox" aria-labelledby="tb-title">
          <p className="eyebrow">Fig. 04 — Parts list</p>
          <h2 id="tb-title">What I reach for.</h2>
          <dl className="toolbox">
            {TOOLBOX.map((g) => (
              <div className="tb-row" key={g.group}>
                <dt>{g.group}</dt>
                <dd>
                  {g.items.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <div className="edu">
            <div>
              <span className="job-meta">Sep 2024 — Dec 2026 · Boston</span>
              <h3>MS, Information Systems</h3>
              <p className="job-org">Northeastern University</p>
              <p className="muted">Parallel Machine Learning · Natural Language Engineering · Generative AI in Data Engineering · Algorithms</p>
            </div>
            <div>
              <span className="job-meta">Oct 2020 — May 2024 · Ahmedabad</span>
              <h3>BTech, Instrumentation & Control</h3>
              <p className="job-org">Nirma University · Minor in CS</p>
              <p className="muted">Robot Control Systems · Process Automation · Mechatronics · Data Science</p>
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section className="contact" id="contact" aria-labelledby="ct-title">
          <div className="wrap">
            <p className="eyebrow">Fig. 05 — Contact</p>
            <h2 id="ct-title" className="ct-big">
              <SplitText text="Let's build" tag="span" className="hn-line" effect="rise" splitType="chars" delay={25} textAlign="left" />
              <SplitText text="the whole stack." tag="span" className="hn-line accent-last" effect="rise" splitType="chars" delay={25} textAlign="left" />
            </h2>
            <p className="lede">
              I'm looking for full-time roles starting January 2027. If you're working on LLMs, agents, forecasting or evaluation, I'd like to
              hear about it.
            </p>
            <div className="ctas">
                <a className="btn btn-solid btn-lg" href={`mailto:${LINKS.email}`}>
                  {LINKS.email}
                </a>
              <a className="btn btn-ghost" href={LINKS.resume} target="_blank" rel="noopener">
                Résumé ↗
              </a>
            </div>
          </div>
          <footer className="wrap foot">
            <span>© 2026 Princy Patel · Boston, MA</span>
            <span>
              <a href={LINKS.github} target="_blank" rel="noopener">GitHub</a> ·{' '}
              <a href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a> · <a href={`tel:${LINKS.phone.replace(/\s/g, '')}`}>{LINKS.phone}</a>
            </span>
          </footer>
        </section>
      </main>
    </>
  );
}
