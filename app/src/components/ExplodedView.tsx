import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LAYERS, type Layer } from '../data';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- plate artwork (100×100, printed on each plate's top face) ---------- */

function rand(seed: number) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function Pattern({ kind }: { kind: Layer['pattern'] }) {
  const r = rand(kind.length * 31 + 7);
  switch (kind) {
    case 'data':
      return (
        <g>
          {Array.from({ length: 64 }, (_, i) => (
            <circle key={i} cx={19 + (i % 8) * 9} cy={19 + Math.floor(i / 8) * 9} r={1.7} opacity={0.2 + r() * 0.8} />
          ))}
        </g>
      );
    case 'models':
      return (
        <g fill="none" strokeWidth={1.4}>
          <path d="M50 18 V34 M50 34 L30 50 M50 34 L70 50 M30 50 L20 68 M30 50 L40 68 M70 50 L60 68 M70 50 L80 68" />
          {[[50, 18], [50, 34], [30, 50], [70, 50], [20, 68], [40, 68], [60, 68], [80, 68]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={3.2} className="fill" />
          ))}
          <path d="M16 82 H84" opacity={0.4} />
        </g>
      );
    case 'foundation':
      return (
        <g>
          {Array.from({ length: 6 }, (_, row) =>
            Array.from({ length: 6 }, (_, col) => (
              <rect key={`${row}-${col}`} x={18 + col * 11} y={18 + row * 11} width={8} height={8} rx={1.5} opacity={0.15 + ((row + col) % 5) * 0.18} />
            )),
          )}
        </g>
      );
    case 'agents': {
      const nodes = [[50, 50], [24, 26], [76, 24], [80, 70], [26, 76], [50, 18], [50, 84]];
      return (
        <g strokeWidth={1.2} fill="none">
          {nodes.slice(1).map(([x, y], i) => (
            <line key={i} x1={50} y1={50} x2={x} y2={y} opacity={0.6} />
          ))}
          <path d="M24 26 L50 18 L76 24 M80 70 L50 84 L26 76" opacity={0.3} />
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 ? 7 : 3.5} className="fill" />
          ))}
        </g>
      );
    }
    case 'eval':
      return (
        <g fill="none" strokeWidth={1.6} strokeLinecap="round">
          {Array.from({ length: 16 }, (_, i) => {
            const x = 22 + (i % 4) * 18;
            const y = 22 + Math.floor(i / 4) * 18;
            return i === 6 || i === 13 ? (
              <path key={i} d={`M${x - 4} ${y - 4} L${x + 4} ${y + 4} M${x + 4} ${y - 4} L${x - 4} ${y + 4}`} className="miss" />
            ) : (
              <path key={i} d={`M${x - 5} ${y} L${x - 1} ${y + 4} L${x + 5} ${y - 4}`} />
            );
          })}
        </g>
      );
    case 'serving':
      return (
        <g fill="none" strokeWidth={1.3}>
          <rect x={30} y={30} width={40} height={40} rx={4} />
          <rect x={40} y={40} width={20} height={20} rx={2} className="fill" />
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i}>
              <path d={`M${36 + i * 7} 30 V20 M${36 + i * 7} 70 V80 M30 ${36 + i * 7} H20 M70 ${36 + i * 7} H80`} />
            </g>
          ))}
        </g>
      );
  }
}

/* ---------- component ---------- */

export default function ExplodedView() {
  const root = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const plates = gsap.utils.toArray<HTMLElement>('.ev-plate', el);
      // callouts are listed top layer first; reverse so callouts[i] matches plates[i]
      const callouts = gsap.utils.toArray<HTMLElement>('.ev-callout', el).reverse();
      const lines = gsap.utils.toArray<SVGPathElement>('.ev-leader', el);
      const dots = gsap.utils.toArray<SVGCircleElement>('.ev-dot', el);
      const assembly = el.querySelector<HTMLElement>('.ev-assembly')!;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mm = gsap.matchMedia();

      // Leader lines run from each plate's right corner to its callout.
      const drawLeaders = () => {
        const svg = svgRef.current;
        if (!svg) return;
        const box = svg.getBoundingClientRect();
        plates.forEach((p, i) => {
          const face = p.querySelector<HTMLElement>('.ev-face')!;
          const a = face.getBoundingClientRect();
          const c = callouts[i]?.getBoundingClientRect();
          if (!c || !lines[i]) return;
          const x1 = a.right - box.left - 4;
          const y1 = a.top + a.height / 2 - box.top;
          const x2 = c.left - box.left - 14;
          const y2 = c.top + 14 - box.top;
          const mx = x1 + (x2 - x1) * 0.55;
          lines[i].setAttribute('d', `M${x1} ${y1} H${mx} L${x2} ${y2}`);
          dots[i].setAttribute('cx', String(x1));
          dots[i].setAttribute('cy', String(y1));
        });
      };

      mm.add(
        {
          desktop: '(min-width: 900px)',
          mobile: '(max-width: 899px)',
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          const gap = desktop ? 78 : 50;
          const packed = desktop ? 16 : 12;

          gsap.set(plates, { z: (i) => i * packed });
          gsap.set(callouts, { autoAlpha: 0, x: 24 });
          gsap.set(lines, { strokeDasharray: 400, strokeDashoffset: 400 });
          gsap.set(dots, { autoAlpha: 0 });

          if (reduce) {
            gsap.set(plates, { z: (i) => i * gap });
            gsap.set(callouts, { autoAlpha: 1, x: 0 });
            gsap.set(lines, { strokeDashoffset: 0 });
            gsap.set(dots, { autoAlpha: 1 });
            requestAnimationFrame(drawLeaders);
            return;
          }

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: desktop ? '+=240%' : '+=200%',
              scrub: 0.6,
              pin: el.querySelector('.ev-pin'),
              onRefresh: drawLeaders,
            },
            // redraw on the scrubbed timeline, not raw scroll, so lines track the plates
            onUpdate: drawLeaders,
          });

          tl.to(assembly, { rotateZ: -38, rotateX: 56, duration: 1 }, 0)
            .to(plates, { z: (i) => i * gap, duration: 0.7, ease: 'power2.inOut', stagger: { each: 0.05, from: 'end' } }, 0.08)
            .to(el.querySelector('.ev-progress-fill'), { scaleX: 1, duration: 1 }, 0);

          const n = LAYERS.length;
          // top plate is described first, reading downward
          for (let k = 0; k < n; k++) {
            const i = n - 1 - k;
            const at = 0.28 + k * 0.1;
            tl.to(callouts[i], { autoAlpha: 1, x: 0, duration: 0.1 }, at).to(plates[i], { '--lit': 1, duration: 0.08 }, at);
            if (desktop) {
              tl.to(lines[i], { strokeDashoffset: 0, duration: 0.1 }, at).to(dots[i], { autoAlpha: 1, duration: 0.04 }, at);
            } else if (k < n - 1) {
              // phones show one callout at a time
              tl.to(callouts[i], { autoAlpha: 0, x: -16, duration: 0.06 }, at + 0.09).to(plates[i], { '--lit': 0.25, duration: 0.06 }, at + 0.09);
            }
          }
          tl.to({}, { duration: 0.1 });
        },
      );

      window.addEventListener('resize', drawLeaders);
      return () => window.removeEventListener('resize', drawLeaders);
    },
    { scope: root },
  );

  return (
    <section className="ev" ref={root} id="system" aria-labelledby="ev-title">
      <div className="ev-pin">
        <header className="ev-head wrap">
          <p className="eyebrow">Fig. 01 — Exploded view</p>
          <h2 id="ev-title">
            Six layers. <span className="dim">I work on all of them.</span>
          </h2>
          <div className="ev-progress" aria-hidden="true">
            <span className="ev-progress-fill" />
          </div>
        </header>

        <div className="ev-stage wrap">
          <div className="ev-scene" aria-hidden="true">
            <div className="ev-assembly">
              {LAYERS.map((l, i) => (
                <div className={`ev-plate p-${l.pattern}`} key={l.id} style={{ zIndex: i }}>
                  <div className="ev-edge" />
                  <div className="ev-face">
                    <svg viewBox="0 0 100 100" className="ev-art">
                      <Pattern kind={l.pattern} />
                    </svg>
                    <span className="ev-stamp">{l.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ol className="ev-callouts">
            {[...LAYERS].reverse().map((l) => (
              <li className="ev-callout" key={l.id} data-id={l.id}>
                <span className="ev-num">{l.id}</span>
                <div>
                  <h3>{l.name}</h3>
                  <p>{l.line}</p>
                  <ul className="chips">
                    {l.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <svg className="ev-lines" ref={svgRef} aria-hidden="true">
            {LAYERS.map((l) => (
              <g key={l.id}>
                <path className="ev-leader" />
                <circle className="ev-dot" r={3} />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
