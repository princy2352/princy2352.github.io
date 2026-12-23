import { Screen, clamp, useInView, useLoopClock } from './shared';

const CLASSES = ['person', 'cup', 'dog', 'bicycle', 'umbrella', 'clock', 'bottle', 'chair', 'bus', 'kite', 'laptop', 'horse'];
const TILES = Array.from({ length: 24 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    cls: CLASSES[i % CLASSES.length],
    hue: 190 + r(1) * 40,
    light: 10 + r(2) * 8,
    box: { x: 10 + r(3) * 30, y: 14 + r(4) * 26, w: 34 + r(5) * 30, h: 30 + r(6) * 28 },
  };
});

const BASE_S = 10057;
const DDP_S = 3153;
const RUN = 5600;
const PERIOD = RUN + 2400;

export default function ParallelViz() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const t = useLoopClock(inView, PERIOD);
  const p = clamp(t / RUN);
  const base = p;
  const ddp = clamp(p / (DDP_S / BASE_S));
  const labeled = Math.floor(ddp * TILES.length);
  const fmt = (s: number) => `${Math.round(s).toLocaleString('en-US')}s`;

  return (
    <div ref={ref}>
      <Screen title="lvis-autolabel · pytorch ddp" className="viz-par">
        <div className="par-tiles">
          {TILES.map((tile, i) => (
            <div
              key={i}
              className={`par-tile ${i < labeled ? 'on' : ''} g${i % 4}`}
              style={{ background: `linear-gradient(140deg, hsl(${tile.hue} 18% ${tile.light + 6}%), hsl(${tile.hue} 22% ${tile.light}%))` }}
            >
              <span
                className="par-box"
                style={{ left: `${tile.box.x}%`, top: `${tile.box.y}%`, width: `${tile.box.w}%`, height: `${tile.box.h}%` }}
              >
                <em>{tile.cls}</em>
              </span>
            </div>
          ))}
        </div>
        <div className="par-race">
          <div className="par-lane">
            <span className="par-name">single process</span>
            <span className="par-bar">
              <i style={{ transform: `scaleX(${base})` }} />
            </span>
            <span className="par-time">{fmt(base * BASE_S)}</span>
          </div>
          <div className="par-lane fast">
            <span className="par-name">DDP · NCCL · AMP</span>
            <span className="par-bar">
              <i style={{ transform: `scaleX(${ddp})` }} />
            </span>
            <span className="par-time">
              {fmt(Math.min(p * BASE_S, DDP_S))}
              {ddp >= 1 && <b> done</b>}
            </span>
          </div>
          <div className={`par-speed ${p >= 1 ? 'on' : ''}`}>3.04× faster</div>
        </div>
      </Screen>
    </div>
  );
}
