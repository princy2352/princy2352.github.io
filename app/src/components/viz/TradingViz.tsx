import { Screen, clamp, useInView, useLoopClock } from './shared';

const AGENTS = ['Portfolio insight', 'Risk profiler', 'Scenario simulator', 'Rebalancer', 'Comparative', 'Temporal'];

// Example queries from the project README, routed to the agent that handles them.
const QUERIES = [
  { q: 'What happens to my portfolio if tech stocks drop 20%?', to: 2, act: 'scenario_simulator → sector shock −20%, position-level impact' },
  { q: 'Is this portfolio suitable for a conservative investor?', to: 1, act: 'risk_profiler → fit score 0–100 vs conservative profile' },
  { q: 'Optimize my portfolio to maximize Sharpe ratio', to: 3, act: 'rebalancer → max-Sharpe weights, buy/sell trades' },
  { q: 'How does my portfolio compare to the S&P 500?', to: 4, act: 'comparative → side-by-side vs index benchmark' },
];

const SLOT = 4200;
const PERIOD = SLOT * QUERIES.length;
const CX = 210;
const CY = 118;
const R = 86;
const pos = AGENTS.map((_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI * 2) / AGENTS.length;
  return [CX + Math.cos(a) * R * 1.55, CY + Math.sin(a) * R] as const;
});

export default function TradingViz() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const t = useLoopClock(inView, PERIOD);
  const k = Math.floor(t / SLOT) % QUERIES.length;
  const u = t - k * SLOT;
  const cur = QUERIES[k];
  const typed = cur.q.slice(0, Math.floor(clamp(u / 1300) * cur.q.length));
  const travel = clamp((u - 1450) / 550);
  const lit = u > 2000;
  const [tx, ty] = pos[cur.to];
  const px = CX + (tx - CX) * travel;
  const py = CY + (ty - CY) * travel;

  return (
    <div ref={ref}>
      <Screen title="risk-desk · router" className="viz-tr">
        <div className="tr-input">
          <span className="tr-prompt">›</span>
          <span>{typed}</span>
          <span className="caret" aria-hidden="true" />
        </div>
        <svg viewBox="0 0 420 236" role="img" aria-label="A question routed from the orchestrator to one of six specialised agents.">
          {pos.map(([x, y], i) => (
            <line key={i} x1={CX} y1={CY} x2={x} y2={y} className={`tr-edge ${i === cur.to && travel > 0 ? 'on' : ''}`} />
          ))}
          {travel > 0 && travel < 1 && <circle cx={px} cy={py} r={4} className="tr-pulse" />}
          <g className="tr-hub">
            <circle cx={CX} cy={CY} r={26} />
            <text x={CX} y={CY + 3} textAnchor="middle">
              router
            </text>
          </g>
          {pos.map(([x, y], i) => (
            <g key={AGENTS[i]} className={`tr-node ${i === cur.to && lit ? 'on' : ''}`}>
              <rect x={x - 62} y={y - 13} width={124} height={26} rx={13} />
              <text x={x} y={y + 4} textAnchor="middle">
                {AGENTS[i]}
              </text>
            </g>
          ))}
        </svg>
        <div className={`tr-out ${lit ? 'on' : ''}`}>{cur.act}</div>
      </Screen>
    </div>
  );
}
