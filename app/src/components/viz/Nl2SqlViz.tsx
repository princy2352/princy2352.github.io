import { Screen, clamp, useInView, useLoopClock } from './shared';

const EXAMPLES = [
  {
    q: 'Top 5 customers by total order value in 2024',
    sql: `SELECT c.name, SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE YEAR(o.order_date) = 2024
GROUP BY c.name
ORDER BY total DESC
LIMIT 5;`,
  },
  {
    q: 'Which products have never been ordered?',
    sql: `SELECT p.product_name
FROM products p
LEFT JOIN order_items oi ON oi.product_id = p.id
WHERE oi.id IS NULL;`,
  },
];

const KW = new Set(['SELECT', 'FROM', 'JOIN', 'LEFT', 'ON', 'WHERE', 'GROUP', 'BY', 'ORDER', 'DESC', 'LIMIT', 'AS', 'IS', 'NULL', 'SUM', 'YEAR']);
const SLOT = 6400;
const PERIOD = SLOT * EXAMPLES.length;

function Highlighted({ code }: { code: string }) {
  return (
    <>
      {code.split(/(\s+|[(),;.=])/).map((tok, i) =>
        KW.has(tok) ? (
          <span key={i} className="kw">
            {tok}
          </span>
        ) : /^\d+$/.test(tok) ? (
          <span key={i} className="num">
            {tok}
          </span>
        ) : (
          tok
        ),
      )}
    </>
  );
}

// smooth decaying loss curve, ending 60% below its start
const LOSS = Array.from({ length: 60 }, (_, i) => {
  const x = i / 59;
  const v = 0.4 + 0.6 * Math.exp(-x * 4.2) + Math.sin(i * 1.7) * 0.025 * (1 - x);
  return [8 + x * 144, 12 + (1 - (v - 0.35) / 0.7) * 70] as const;
});

export default function Nl2SqlViz() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const t = useLoopClock(inView, PERIOD);
  const k = Math.floor(t / SLOT) % EXAMPLES.length;
  const u = t - k * SLOT;
  const ex = EXAMPLES[k];
  const typed = ex.q.slice(0, Math.floor(clamp(u / 1100) * ex.q.length));
  const shown = ex.sql.slice(0, Math.floor(clamp((u - 1400) / 2600) * ex.sql.length));
  const done = u > 4100;
  const lossN = Math.max(2, Math.floor(clamp(t / 3000) * LOSS.length));

  return (
    <div ref={ref}>
      <Screen title="nl2sql · llama-3.1 + lora" className="viz-sql">
        <div className="sql-grid">
          <div>
            <div className="sql-q">
              <span className="tag">question</span>
              <p>
                {typed}
                <span className="caret" aria-hidden="true" />
              </p>
            </div>
            <pre className="sql-code" aria-label="Generated SQL">
              <code>
                <Highlighted code={shown} />
                {!done && u > 1400 && <span className="caret" aria-hidden="true" />}
              </code>
            </pre>
            <div className={`sql-ok ${done ? 'on' : ''}`}>✓ parses · runs on the schema</div>
          </div>
          <div className="sql-side">
            <span className="tag">training loss</span>
            <svg viewBox="0 0 160 96" role="img" aria-label="Training loss falling by 60 percent">
              <polyline points={LOSS.slice(0, lossN).map((p) => p.join(',')).join(' ')} className="sql-loss" />
            </svg>
            <span className="sql-drop">−60%</span>
            <ul>
              <li>4-bit base</li>
              <li>LoRA ≈ 1% trainable</li>
              <li>100K+ examples</li>
            </ul>
          </div>
        </div>
      </Screen>
    </div>
  );
}
