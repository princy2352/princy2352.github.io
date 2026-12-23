import { useEffect, useState, type ReactNode } from 'react';

type Step = { in: string; out?: string[] };

const SESSION: Step[] = [
  { in: 'from princy import Princy' },
  { in: 'me = Princy()' },
  { in: 'me.based_in', out: ["'Boston, MA'"] },
  { in: 'me.shipped', out: ["['agenttrace', 'motorpilot-ai',", " 'foresightfm', 'risk-agents',", " 'nl2sql', 'ddp-cv']"] },
  { in: 'me.focus', out: ["('llm fine-tuning', 'agents',", " 'forecasting', 'evaluation')"] },
  { in: 'me.open_to_work()', out: ['True  # full-time, from Jan 2027'] },
];

const KW = new Set(['from', 'import', 'True', 'False', 'None']);

/** Minimal Python highlighter: keywords, strings, comments, calls. */
function py(src: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /('[^']*'?|#.*$|\b[A-Za-z_]\w*\b|\d+|[^\sA-Za-z_\d'#]+|\s+)/g;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(src))) {
    const t = m[0];
    const next = src[m.index + t.length];
    let cls = '';
    if (t.startsWith("'")) cls = 'py-str';
    else if (t.startsWith('#')) cls = 'py-com';
    else if (KW.has(t)) cls = t === 'True' || t === 'False' || t === 'None' ? 'py-const' : 'py-kw';
    else if (/^[A-Z]/.test(t)) cls = 'py-cls';
    else if (/^\w+$/.test(t) && next === '(') cls = 'py-fn';
    else if (/^[^\w\s]+$/.test(t)) cls = 'py-pun';
    out.push(cls ? <span key={i++} className={cls}>{t}</span> : t);
  }
  return out;
}

const TYPE_MS = 38;
const PAUSE_MS = 380;

export default function PyRepl() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // progress: how many steps are complete, and how many chars of the current input are typed
  const [done, setDone] = useState(reduce ? SESSION.length : 0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (reduce || done >= SESSION.length) return;
    const line = SESSION[done].in;
    const id =
      chars < line.length
        ? window.setTimeout(() => setChars((c) => c + 1), chars === 0 ? 500 : TYPE_MS)
        : window.setTimeout(() => {
            setDone((d) => d + 1);
            setChars(0);
          }, PAUSE_MS);
    return () => clearTimeout(id);
  }, [done, chars, reduce]);

  return (
    <div className="screen hb-term" role="img" aria-label="A Python session describing Princy: based in Boston, shipped AgentTrace, MotorPilot AI, ForeSightFM, risk agents, NL to SQL and a DDP computer vision pipeline; focused on LLM fine-tuning, agents, forecasting and evaluation; open to full-time roles from January 2027.">
      <div className="screen-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="screen-title">python3 · ~/princy</span>
      </div>
      <div className="repl" aria-hidden="true">
        <p className="py-banner">Python 3.12.4 on darwin</p>
        {SESSION.slice(0, done).map((s) => (
          <div key={s.in}>
            <p>
              <span className="py-ps">&gt;&gt;&gt;</span> {py(s.in)}
            </p>
            {s.out?.map((o) => (
              <p key={o} className="py-out">
                {py(o)}
              </p>
            ))}
          </div>
        ))}
        <p>
          <span className="py-ps">&gt;&gt;&gt;</span> {done < SESSION.length && py(SESSION[done].in.slice(0, chars))}
          <span className="caret" />
        </p>
      </div>
    </div>
  );
}
