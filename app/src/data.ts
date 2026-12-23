export const LINKS = {
  email: 'princyyp.2352@gmail.com',
  github: 'https://github.com/princy2352',
  linkedin: 'https://linkedin.com/in/princy-patel-4a7a19206',
  resume: '/Princy-Patel-Resume.pdf',
  phone: '+1 401 286 2916',
};

export type Layer = {
  id: string;
  name: string;
  line: string;
  tags: string[];
  pattern: 'data' | 'models' | 'foundation' | 'agents' | 'eval' | 'serving';
};

/** Bottom → top. Each plate of the exploded view. */
export const LAYERS: Layer[] = [
  {
    id: '01',
    name: 'Data & features',
    line: 'Pipelines over 1.19M+ client records and 2,500+ features, plus macroeconomic signals for forecasting.',
    tags: ['SQL', 'Snowflake', 'Pandas'],
    pattern: 'data',
  },
  {
    id: '02',
    name: 'Models',
    line: '15+ ML and deep learning models benchmarked, with calibration and out-of-time validation. CatBoost won.',
    tags: ['CatBoost', 'XGBoost', 'TabNet'],
    pattern: 'models',
  },
  {
    id: '03',
    name: 'Foundation models',
    line: 'Llama 3.1, Mistral and Qwen3 fine-tuned with LoRA. Chronos-2, TimeGPT and TimesFM benchmarked for forecasting.',
    tags: ['LoRA', 'Unsloth', 'Hugging Face'],
    pattern: 'foundation',
  },
  {
    id: '04',
    name: 'Agents & retrieval',
    line: 'RAG pipelines and tool-using agents, with every tool output screened for prompt injection.',
    tags: ['LangChain', 'Agno', 'Qdrant'],
    pattern: 'agents',
  },
  {
    id: '05',
    name: 'Evaluation',
    line: 'LLM-as-a-Judge over 12,000+ claims. SHAP attribution and conformal intervals on the rest.',
    tags: ['SHAP', 'Conformal', 'MLflow'],
    pattern: 'eval',
  },
  {
    id: '06',
    name: 'Serving & scale',
    line: 'FastAPI endpoints on AWS, and multi-GPU PyTorch DDP training at a 3.04× speedup.',
    tags: ['FastAPI', 'AWS', 'CUDA'],
    pattern: 'serving',
  },
];

export type Metric = { to: number; from?: number; prefix?: string; suffix?: string; decimals?: number; separator?: string; label: string; src: string };

export const METRICS: Metric[] = [
  { to: 20, prefix: '$', suffix: 'M', label: 'net-new margin balances, up from $8.9M', src: 'Margin pilot · Fidelity' },
  { to: 3, prefix: '~', suffix: '×', label: 'conversion lift from the propensity model', src: 'Champion of 15+ models' },
  { to: 12000, suffix: '+', separator: ',', label: 'AI-generated claims validated', src: 'LLM-as-a-Judge harness' },
  { to: 0, from: 42, suffix: ' / 42', label: 'injection attacks got through a live agent', src: 'AgentTrace · AgentDojo' },
  { to: 3.04, suffix: '×', decimals: 2, label: 'training speedup on multi-GPU DDP', src: 'Parallel CV pipeline' },
];

export type Showcase = {
  id: 'agenttrace' | 'motorpilot' | 'trading' | 'nl2sql' | 'parallel';
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  numbers: { value: string; label: string }[];
  tags: string[];
  href: string;
  screen: string;
};

/** Main projects: each one gets its own animated panel. */
export const SHOWCASE: Showcase[] = [
  {
    id: 'agenttrace',
    title: 'AgentTrace',
    kicker: 'Agent security · Fine-tuning',
    summary:
      'Agents read email, files and web pages, and any of that text can carry an attack. AgentTrace sits between the agent and its tools and scores every tool output before the agent sees it.',
    points: [
      'Qwen3-0.6B fine-tuned with LoRA on free Colab GPUs; runs on a laptop CPU.',
      'Four runs to get here. Run 1 learned a shortcut and caught 2 of 170 reworded attacks.',
      'Runs as a CPU defense inside AgentDojo: 1,332 agent episodes, 170 ms median latency on a T4.',
    ],
    numbers: [
      { value: '65.6%', label: 'reworded attacks caught at 5% false alarms (DeBERTa: 16.7%)' },
      { value: '0 / 42', label: 'attacks got through a live AgentDojo agent (no defense: 7)' },
      { value: '0.965', label: 'AUROC on the blind test set' },
    ],
    tags: ['Qwen3', 'LoRA', 'Unsloth', 'AgentDojo', 'PyTorch'],
    href: 'https://github.com/princy2352/AgentTrace',
    screen: 'agenttrace · tool-output filter',
  },
  {
    id: 'motorpilot',
    title: 'MotorPilot AI',
    kicker: 'Control · Verification · MCP',
    summary:
      'A closed-loop speed controller for a brushless DC motor in plain C11, with the tooling to prove it meets its requirements. An MCP server lets an AI model propose new test cases, and nothing runs until a person approves it.',
    points: [
      'PI loop with anti-windup, current foldback, overcurrent trip and stall detection, run against a simulated motor.',
      '17 requirements traced to evidence; a mutation check plants 10 bugs and the tests catch all of them.',
      'Eight narrowly scoped MCP tools: no shell, no file writes, every call audited.',
    ],
    numbers: [
      { value: '0.8 s', label: 'to settle a 1500 RPM step, no overshoot' },
      { value: '100%', label: 'line coverage, 99.38% branch' },
      { value: '10 / 10', label: 'planted bugs detected' },
    ],
    tags: ['C11', 'Python', 'MCP', 'Ollama', 'CMake'],
    href: 'https://github.com/princy2352/motorpilot-ai',
    screen: 'motorpilot · make verify',
  },
  {
    id: 'trading',
    title: 'Multi-agent risk analysis',
    kicker: 'Agents · Finance',
    summary:
      'A trading platform with six specialised LangChain agents behind it. Ask a question in plain English and it goes to the agent that can answer it: insight, risk profiling, stress tests, rebalancing, benchmarking or time horizons.',
    points: [
      'Stress tests against 2008, 2020 and the dot-com crash, plus Monte Carlo simulation.',
      'Rebalancing with Modern Portfolio Theory: max Sharpe, min variance, risk parity.',
      'Live market view, candlestick pattern detection and order management in Streamlit.',
    ],
    numbers: [
      { value: '6', label: 'specialised agents' },
      { value: '7', label: 'core portfolio risk metrics' },
    ],
    tags: ['LangChain', 'Snowflake', 'yfinance', 'Streamlit', 'Python'],
    href: 'https://github.com/princy2352/ai-powered-trading-platform',
    screen: 'risk-desk · router',
  },
  {
    id: 'nl2sql',
    title: 'Natural language → SQL',
    kicker: 'LLM fine-tuning',
    summary:
      'Llama 3.1 and Mistral 7B fine-tuned to turn plain questions into SQL, small enough to train and run on a consumer GPU.',
    points: [
      'Trained on 100,000+ SQL examples with Unsloth.',
      '4-bit quantization with LoRA adapters: about 1% of the model is trainable.',
      'Custom tokenization for SQL structure, joins and filters.',
    ],
    numbers: [
      { value: '−60%', label: 'training loss' },
      { value: '100K+', label: 'training examples' },
    ],
    tags: ['Llama 3.1', 'Mistral 7B', 'LoRA', 'Unsloth', '4-bit'],
    href: 'https://github.com/princy2352/ML-Projects/tree/main/llms%20fine%20tuning',
    screen: 'nl2sql · inference',
  },
  {
    id: 'parallel',
    title: 'Parallel ML for computer vision',
    kicker: 'Distributed training',
    summary:
      'Automatic labeling of the LVIS dataset with YOLO-World and OpenCV, then the same pipeline made fast: CPU parallelism first, then multi-GPU training.',
    points: [
      'CLAHE preprocessing scaled across 2–36 CPU configurations with Dask and Joblib.',
      'PyTorch DDP with NCCL and mixed precision across GPUs.',
    ],
    numbers: [
      { value: '3.04×', label: 'speedup' },
      { value: '10,057s → 3,153s', label: 'end-to-end training time' },
    ],
    tags: ['PyTorch DDP', 'NCCL', 'CUDA', 'AMP', 'Dask', 'YOLO-World'],
    href: 'https://github.com/princy2352/parallel-ml-for-computer-vision',
    screen: 'lvis-autolabel · ddp',
  },
];

export const MORE: { title: string; kicker: string; body: string; href: string }[] = [
  { title: 'PDF Q&A bot', kicker: 'RAG', body: 'Questions answered from your own PDFs, grounded in retrieved chunks.', href: 'https://github.com/princy2352/ML-Projects/tree/main/pdf_qna_bot' },
  { title: 'Hospital appointment scheduling', kicker: 'Applied NLP', body: 'Books appointments from plain language via Calendly, confirms by email.', href: 'https://github.com/princy2352/hospital-appointment-scheduling' },
  { title: 'Medical chatbot', kicker: 'Voice · LLM', body: 'A voice-enabled health assistant on LangChain and OpenAI.', href: 'https://github.com/princy2352/ML-Projects/tree/main/Medical_ChatBot' },
  { title: 'Model serving on AWS', kicker: 'Deployment', body: 'A FastAPI inference service with schema validation, deployed on AWS.', href: 'https://github.com/princy2352/ML-Projects' },
];

export const AGENTS = [
  { name: 'Multi-agent team', note: 'A lead splits the task, delegates to specialists and reconciles the results.', href: 'https://github.com/princy2352/AI-Agents/tree/main/team' },
  { name: 'Finance analyst', note: 'Market data and fundamentals in, a summarized analyst view out.', href: 'https://github.com/princy2352/AI-Agents/tree/main/Finance%20AI%20Agent' },
  { name: 'Coding research', note: 'Researches a technical question and returns working code with references.', href: 'https://github.com/princy2352/AI-Agents/tree/main/CodingResearchAgent' },
  { name: 'Learning assistant', note: 'Curates repos, papers and videos for a topic, or summarizes a pasted URL.', href: 'https://github.com/princy2352/AI-Agents/tree/main/Learning_Assistant_Agent' },
  { name: 'Job search', note: 'Filters openings against a profile down to the ones worth applying to.', href: 'https://github.com/princy2352/AI-Agents/tree/main/jobsearch' },
  { name: 'Health agent', note: 'Retrieval behind every answer instead of unsourced generation.', href: 'https://github.com/princy2352/AI-Agents/tree/main/Health' },
  { name: 'Blog generator', note: 'Researches a topic before it starts drafting long-form posts.', href: 'https://github.com/princy2352/AI-Agents/tree/main/blog_generator' },
  { name: 'Post generator', note: 'Turns a topic or link into short social copy that keeps the point intact.', href: 'https://github.com/princy2352/AI-Agents/tree/main/post_generator' },
];

export type Job = {
  when: string;
  where: string;
  role: string;
  org: string;
  badge: string;
  impact: { value: string; label: string }[];
  tracks: { name: string; icon: 'target' | 'wave' | 'judge' | 'doc' | 'eye' | 'pulse' | 'gear'; points: string[] }[];
};

export const JOBS: Job[] = [
  {
    when: 'Jan 2026 — Aug 2026',
    where: 'Boston, MA',
    role: 'Data Scientist Co-op',
    org: 'Fidelity Investments',
    badge: 'FI',
    impact: [
      { value: '$20M', label: 'net-new margin balances, up from $8.9M' },
      { value: '~3×', label: 'conversion lift' },
      { value: '53%', label: 'AI cohort adoption, up from 27%' },
      { value: '12,000+', label: 'LLM-generated claims validated' },
    ],
    tracks: [
      {
        name: 'Propensity modeling',
        icon: 'target',
        points: [
          'Margin propensity model on 1.19M+ client records and 2,500+ features; 15+ ML/DL models trained, CatBoost selected.',
          'SHAP, LIME, calibration and out-of-time validation for targeting the business could explain.',
          'Launched a proactive margin discount pilot with cross-functional teams: ~3× conversion lift.',
        ],
      },
      {
        name: 'ForeSightFM forecasting',
        icon: 'wave',
        points: [
          'Architected an enterprise forecasting platform benchmarking Chronos-2, TimeGPT, TimesFM, Moirai and Lag-Llama against deep learning and econometrics.',
          'Pipelines with macroeconomic inputs, rolling backtests and conformal prediction for uncertainty-aware forecasts.',
          'Mixture of Time Experts (MoTE): TOPSIS ranking, out-of-fold predictions and AutoGluon stacking to combine models.',
          'SHAP, LIME and LLM-written narratives in dashboards for scenario analysis and model comparison.',
        ],
      },
      {
        name: 'LLM evaluation',
        icon: 'judge',
        points: [
          'LLM-as-a-Judge framework validating 12,000+ AI-generated claims across ~1,000 equities.',
          'Scored factual accuracy, hallucination risk, compliance and citation integrity to find grounding gaps.',
        ],
      },
    ],
  },
  {
    when: 'Jan 2024 — May 2024',
    where: 'Ahmedabad, India',
    role: 'Machine Learning Intern',
    org: 'F(x) is AI',
    badge: 'FX',
    impact: [
      { value: '−60%', label: 'manual invoice handling' },
      { value: '500+', label: 'invoices processed a week' },
    ],
    tracks: [
      { name: 'Document AI', icon: 'doc', points: ['OCR plus GPT-3 to pull key fields from invoices into structured output, with sensitive data kept secure.'] },
      { name: 'Computer vision', icon: 'eye', points: ['YOLOv4 on Darknet for people and object tracking in retail.', 'Virtual try-on with GANs, facial landmarks and segmentation.'] },
      { name: 'Time series', icon: 'pulse', points: ['LSTM autoencoder flagging anomalies in S&P 500 OHLCV history.'] },
    ],
  },
  {
    when: 'Jun 2023 — Aug 2023',
    where: 'Remote',
    role: 'Research Intern',
    org: 'IIT Delhi — AIA FSM',
    badge: 'IIT',
    impact: [
      { value: '+40%', label: 'prediction accuracy' },
      { value: '−60%', label: 'maintenance cost' },
    ],
    tracks: [
      { name: 'Industrial ML', icon: 'gear', points: ['Random Forest and Gradient Boosting on production-line data.', 'Early tool-wear prediction on lathe machines.'] },
    ],
  },
];

export const TOOLBOX: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'SQL', 'C', 'C++', 'R', 'Java', 'JavaScript', 'MATLAB'] },
  { group: 'LLMs & agents', items: ['Hugging Face', 'Unsloth', 'LoRA', 'LangChain', 'Agno', 'RAG', 'MCP', 'Ollama', 'Claude Code', 'LangSmith'] },
  { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'JAX', 'scikit-learn', 'CatBoost', 'XGBoost', 'LightGBM', 'TabNet'] },
  { group: 'Evaluation & explainability', items: ['LLM-as-a-Judge', 'SHAP', 'LIME', 'PDP', 'Conformal prediction', 'Causal inference'] },
  { group: 'Forecasting', items: ['Chronos-2', 'TimeGPT', 'TimesFM', 'Moirai', 'Lag-Llama', 'AutoGluon', 'Econometrics'] },
  { group: 'Computer vision', items: ['OpenCV', 'YOLO-World', 'YOLOv4', 'GANs', 'Segmentation'] },
  { group: 'Scale & serving', items: ['PyTorch DDP', 'NCCL', 'CUDA', 'Dask', 'FastAPI', 'Docker', 'Kubernetes'] },
  { group: 'Cloud & data', items: ['AWS SageMaker', 'Bedrock', 'S3', 'Azure ML', 'GCP', 'Snowflake', 'PostgreSQL', 'Qdrant', 'Pinecone'] },
  { group: 'MLOps', items: ['MLflow', 'Weights & Biases', 'Git', 'Streamlit', 'Tableau', 'Power BI'] },
];

export const MARQUEE = ['Fine-tuning', 'Agents', 'RAG', 'Forecasting', 'Evaluation', 'Explainability', 'Distributed training', 'Serving'];
