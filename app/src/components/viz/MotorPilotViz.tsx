import { Screen, clamp, useInView, useLoopClock } from './shared';

// Lines from the project's own `make verify` output.
const LOG = [
  ['build', '0 warnings'],
  ['unit_tests', '39/39 tests'],
  ['coverage', 'line 100%, branch 99.38%'],
  ['sil_suite', '14/14 scenarios'],
  ['negative_controls', '3/3 rejected'],
  ['pytest', '89 passed'],
  ['mcp_smoke', '14/14 checks'],
  ['ai_workflow_demo', '6/6 checks'],
  ['plots', '8 PNG files'],
  ['mutation', '10/10 defects detected'],
  ['report', '17/17 requirements'],
];

const SIM_T = 3; // simulated seconds on the chart
const RUN = 5200; // ms to draw it
const PERIOD = RUN + 2600;
const W = 420;
const H = 190;
const MAX = 1800;

const DIST_AT = 1.9;
function rpm(t: number) {
  const step = 1500 * (1 - Math.exp(-t / 0.16));
  if (t < DIST_AT) return step;
  const x = (t - DIST_AT) / 0.07;
  return step - 132.8 * x * Math.exp(1 - x);
}
const X = (t: number) => 34 + (t / SIM_T) * (W - 44);
const Y = (v: number) => H - 22 - (v / MAX) * (H - 36);

export default function MotorPilotViz() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const t = useLoopClock(inView, PERIOD);
  const p = clamp(t / RUN);
  const simT = p * SIM_T;

  const pts: string[] = [];
  for (let s = 0; s <= simT; s += 0.01) pts.push(`${X(s).toFixed(1)},${Y(rpm(s)).toFixed(1)}`);
  const now = rpm(simT);
  const duty = clamp(0.06 + (1500 - now) / 900 + now / 3200, 0, 1);
  const lines = Math.floor(clamp((t - 300) / (RUN - 600)) * LOG.length);
  const done = t > RUN;

  return (
    <div ref={ref}>
      <Screen title="motorpilot · make verify" className="viz-mp">
        <div className="mp-grid">
          <div className="mp-chart">
            <div className="mp-read">
              <span>
                speed <b>{Math.round(now)}</b> rpm
              </span>
              <span>
                setpoint <b>1500</b>
              </span>
              <span>
                duty <b>{Math.round(duty * 100)}%</b>
              </span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Simulated speed response: a 1500 RPM step settles in about 0.8 seconds, then recovers from a load disturbance.">
              {[0, 500, 1000, 1500].map((v) => (
                <g key={v}>
                  <line x1={34} x2={W - 10} y1={Y(v)} y2={Y(v)} className="mp-gridline" />
                  <text x={28} y={Y(v) + 3} className="mp-axis" textAnchor="end">
                    {v}
                  </text>
                </g>
              ))}
              {[0, 1, 2, 3].map((s) => (
                <text key={s} x={X(s)} y={H - 6} className="mp-axis" textAnchor="middle">
                  {s}s
                </text>
              ))}
              <line x1={X(0)} x2={W - 10} y1={Y(1500)} y2={Y(1500)} className="mp-set" />
              <rect x={X(0)} y={Y(1515)} width={X(0.8) - X(0)} height={Y(1485) - Y(1515)} className="mp-band" opacity={simT > 0.8 ? 1 : 0} />
              {simT > 0.8 && (
                <g className="mp-tag">
                  <line x1={X(0.8)} x2={X(0.8)} y1={Y(1500)} y2={Y(900)} />
                  <text x={X(0.8) + 5} y={Y(950)}>settled 0.798s</text>
                </g>
              )}
              {simT > DIST_AT + 0.1 && (
                <g className="mp-tag">
                  <text x={X(DIST_AT) - 4} y={Y(1180)} textAnchor="middle">
                    load ×3
                  </text>
                  <text x={X(DIST_AT) - 4} y={Y(1060)} textAnchor="middle">
                    −132.8 rpm
                  </text>
                </g>
              )}
              <polyline points={pts.join(' ')} className="mp-line" />
              <circle cx={X(simT)} cy={Y(now)} r={3.5} className="mp-head" />
            </svg>
          </div>
          <ol className="mp-log" aria-label="Verification log">
            {LOG.map(([name, note], i) => (
              <li key={name} className={i < lines ? 'on' : ''}>
                <span className="n">[{String(i + 1).padStart(2, ' ')}/11]</span> <span className="ok">PASS</span> <span className="nm">{name}</span>{' '}
                <span className="nt">{note}</span>
              </li>
            ))}
            <li className={`mp-overall ${done ? 'on' : ''}`}>OVERALL: PASS in 51.43 s</li>
          </ol>
        </div>
      </Screen>
    </div>
  );
}
