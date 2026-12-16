import type {
  CertificationRecord,
  CreditScenarioSpec,
  DagNodeSpec,
  EducationRecord,
  HitlScenarioMode,
  OssContribution,
  ProjectDossier,
  TelemetryMetric,
  TechStackCategory,
  TwinFallbackEntry,
} from '../types/portfolio';

export const OWNER_PROFILE = {
  name: 'Aditya Manoj Ranganekar',
  displayName: 'Aditya Ranganekar',
  shortMark: 'AMR',
  role: 'Applied AI, Agentic Systems & MLOps',
  focus: 'Applied AI / Backend / MLOps',
  location: 'Pune, India',
  availability: 'Open to Applied AI, Backend & MLOps roles',
  availabilityWindow: 'Jan–Jun 2027 (6 mos) · Remote / Blr / Pune',
  bio: 'Final-year AI & Data Science engineer at VIIT Pune. I design multi-agent LangGraph workflows, train domain-specific ML models, and ship them end-to-end with FastAPI, Docker, and AWS.',
  quickStats: '2 Live Agents · 3 MLOps Systems · 2 Merged OSS PRs',
  email: 'aditya.m.ranganekar@gmail.com',
  githubUrl: 'https://github.com/AdityaRanganekar',
  linkedinUrl: 'https://www.linkedin.com/in/aditya-ranganekar',
  leetcodeUrl: 'https://leetcode.com/u/AdiRanganekar',
  hackerrankUrl: 'https://www.hackerrank.com/profile/AdiRanganekar',
  cvPath: '/Aditya_Ranganekar_Applied_AI_Agentic_Resume.pdf',
} as const;

export const RESUME_TRACKS = [
  {
    label: 'Applied AI / Agentic',
    href: '/Aditya_Ranganekar_Applied_AI_Agentic_Resume.pdf',
  },
  {
    label: 'DS / ML / MLOps',
    href: '/Aditya_Ranganekar_DS_ML_MLOps_Resume.pdf',
  },
  {
    label: 'Backend / Cloud & AI',
    href: '/Aditya_Ranganekar_Backend_Cloud_AI_Resume.pdf',
  },
] as const;

export const HERO_TELEMETRY_STRIP: TelemetryMetric[] = [
  {
    label: 'Spearman Rank ρ',
    value: '0.9515',
    detail: 'Agentic Career Twin · p = 2.28e-5',
    tone: 'emerald',
  },
  {
    label: 'Fraud XGBoost F1',
    value: '0.976',
    detail: '6.36M-row ETL · 98.97% recall',
    tone: 'neutral',
  },
  {
    label: 'FinBERT Accuracy',
    value: '87.81%',
    detail: '0.8384 macro F1 · CPU Docker CD',
    tone: 'neutral',
  },
  {
    label: 'OSS Branch Coverage',
    value: '100.00%',
    detail: 'vacanza/holidays PR #4352',
    tone: 'emerald',
  },
];

export const PROJECTS: ProjectDossier[] = [
  {
    id: 'career-twin',
    indexLabel: '01',
    title: 'Agentic Career Twin',
    tagline: '6-Node LangGraph DAG with ONNX MiniLM-L6-v2 Retrieval & AHP Calibration',
    category: 'flagship',
    isLive: true,
    statusTags: ['LIVE', '6-NODE DAG', '54 TESTS'],
    headlineMetrics: [
      { label: 'Spearman ρ', value: '0.9515', detail: 'p = 2.28 × 10⁻⁵', tone: 'emerald' },
      { label: 'Hallucinated URLs', value: '0.0%', detail: 'Strict evidence grounding', tone: 'emerald' },
      { label: 'Verified Suite', value: '54 tests', detail: 'Zero-mock DAG invariants', tone: 'emerald' },
      { label: 'Embedding Runtime', value: 'ONNX', detail: 'MiniLM-L6-v2 CPU', tone: 'cobalt' },
    ],
    testSummary: {
      count: '54 passing tests',
      detail: 'Covers AHP eigenvector consistency, exponential decay math, IDOR 403 isolation, and fail-closed 503 role gates.',
    },
    overview: {
      problem:
        'LLM-only resume evaluators produce uncalibrated, non-monotonic scores and fabricate citation URLs when grounding candidate claims against role rubrics.',
      architectureSummary:
        'A deterministic 6-node LangGraph DAG combines local ONNX MiniLM-L6-v2 semantic retrieval with Analytic Hierarchy Process (AHP) eigenvector weights, exponential recency decay, and strict URL provenance verification.',
      keyHighlights: [
        'Achieves 0.9515 Spearman rank correlation (p = 2.28 × 10⁻⁵) against calibrated benchmark rankings.',
        'Enforces 0.0% hallucinated URLs via allowlisted evidence resolution and schema-validated synthesis.',
        'Hardened with HS256 JWT session auth, IDOR 403 ownership checks, and fail-closed HTTP 503 on unresolvable offline roles.',
      ],
    },
    deepEngineering: {
      decisions: [
        {
          title: 'AHP Principal Eigenvectors Over Uncalibrated LLM Scores',
          rationale:
            'Prompted LLM numeric ratings drift across runs and violate pairwise transitivity when weighting system design, MLOps rigor, and testing depth.',
          tradeoff:
            'Requires explicit pairwise judgment matrices per target role instead of freeform prompting.',
          invariant:
            'Consistency Ratio strictly enforced at CR < 0.10 before any composite candidate score is emitted.',
        },
        {
          title: '4.5-Year Exponential Skill Half-Life & Continuous Semantic Ramp',
          rationale:
            'Binary keyword matching over-credits stale coursework and penalizes adjacent terminology; a continuous semantic ramp (0.45–0.78) paired with 4.5-yr half-life decay reflects real engineering currency.',
          tradeoff:
            'Slightly lower recall on undated legacy artifacts in exchange for monotonic ranking accuracy.',
          invariant:
            'ONNX MiniLM-L6-v2 inference executes deterministically on CPU with zero external embedding API latency.',
        },
        {
          title: 'Fail-Closed HTTP 503 & IDOR 403 Security Boundary',
          rationale:
            'Silently falling back to generic role rubrics during offline catalog misses corrupts benchmark integrity; cross-tenant session reads risk data leakage.',
          tradeoff:
            'Explicitly rejects unresolvable role lookups instead of guessing rubric weights.',
          invariant:
            'HS256 JWT validation + tenant ownership guard returns HTTP 403 on mismatch and HTTP 503 on missing role specs.',
        },
      ],
      failureModes: [
        'Unresolvable offline role catalog lookup -> fail-closed HTTP 503 before graph execution.',
        'Cross-user evaluation session access -> immediate IDOR HTTP 403 termination.',
        'Similarity score below 0.45 floor -> clamped to zero contribution to eliminate semantic noise.',
      ],
      stackTags: ['LangGraph', 'ONNX MiniLM-L6-v2', 'FastAPI', 'AHP Linear Algebra', 'HS256 JWT', 'pytest'],
    },
    links: {
      liveUrl: 'https://agentic-career-twin-fbvq.vercel.app',
      repoUrl: 'https://github.com/AdityaRanganekar/Agentic-Career-Twin',
    },
  },
  {
    id: 'credit-due-diligence',
    indexLabel: '02A',
    title: 'Corporate Credit Due Diligence Agent',
    tagline: 'LangGraph + Gemini SSE Workbench with MemorySaver HITL Escalation Gate',
    category: 'flagship-paired',
    pairedWithId: 'credit-risk-api',
    isLive: true,
    hasHitlGate: true,
    statusTags: ['LIVE', 'HITL GATE', 'SSE STREAM', 'VIDEO'],
    headlineMetrics: [
      { label: 'Graph Topology', value: '5 Nodes', detail: 'Conditional HITL routing', tone: 'cobalt' },
      { label: 'Checkpoint Gate', value: 'MemorySaver', detail: '409 Conflict abort guard', tone: 'amber' },
      { label: 'Offline Tests', value: '19 tests', detail: 'Deterministic graph states', tone: 'emerald' },
      { label: 'Trajectory Evals', value: '11 evals', detail: 'End-to-end tool routing', tone: 'emerald' },
    ],
    testSummary: {
      count: '19 tests + 11 evals',
      detail: 'Verifies interrupt/resume state integrity, permanent 409 Conflict abort behavior, and SSE event sequencing.',
    },
    overview: {
      problem:
        'Automated credit underwriting agents cannot blindly approve high-default-risk corporate borrowers, nor can they block HTTP workers while waiting for risk committee sign-off.',
      architectureSummary:
        'A 5-node LangGraph workbench streams real-time SSE telemetry, calls the paired Credit Risk Scoring API over HTTP, and suspends execution via checkpointed state (MemorySaver) for Human-in-the-Loop pauses whenever PD breaches policy thresholds.',
      keyHighlights: [
        '5 explicit graph nodes: extractor_node, scoring_node, route_after_scoring, human_review_node, and synthesizer_node.',
        'Async SSE streaming delivers node transitions and scoring diagnostics to the underwriter UI in real time.',
        'Rejected escalations lock the thread in a permanent HTTP 409 Conflict abort state to prevent replay tampering.',
      ],
    },
    deepEngineering: {
      decisions: [
        {
          title: 'MemorySaver Interrupt Gate With Permanent 409 Conflict Guard',
          rationale:
            'Human analysts need hours or minutes to inspect high-risk borrower covenants; holding open synchronous connections wastes compute and risks duplicate approvals.',
          tradeoff:
            'Thread state lifecycle must explicitly distinguish paused, authorized, and permanently rejected checkpoints.',
          invariant:
            'Once human_review_node records a Reject decision, subsequent resume attempts return HTTP 409 Conflict.',
        },
        {
          title: 'Microservice Separation Between LLM Orchestration & WoE Risk Scoring',
          rationale:
            'Keeping probability-of-default calculation inside an isolated FastAPI service ensures regulatory explainability and zero LLM arithmetic hallucination.',
          tradeoff:
            'Introduces explicit network contract serialization between scoring_node and the scoring API.',
          invariant:
            'Scoring payload validation fails explicitly rather than letting the LLM synthesize an improvised PD estimate.',
        },
      ],
      failureModes: [
        'Attempted resume on rejected thread -> HTTP 409 Conflict immutable audit lock.',
        'Paired Credit Risk API timeout -> structured error telemetry surfaced via SSE without silent fallback score.',
      ],
      stackTags: ['LangGraph', 'Gemini Flash', 'SSE Streaming', 'MemorySaver', 'FastAPI', 'Trajectory Evals'],
    },
    links: {
      liveUrl: 'https://main.dp72r5jjz9hdi.amplifyapp.com',
      repoUrl: 'https://github.com/AdityaRanganekar/CorporateCreditDueDiligenceAgent',
      youtubeId: 'vNZbuoF4EZI',
      videoNotes: [
        'Live SSE due-diligence trace across extractor_node and scoring_node.',
        'MemorySaver interrupt demonstration showing Authorize vs. permanent 409 Conflict Reject.',
      ],
    },
  },
  {
    id: 'credit-risk-api',
    indexLabel: '02B',
    title: 'Credit Risk Scoring API',
    tagline: 'LendingClub WoEEncoder + LogisticRegression Calibration Microservice',
    category: 'flagship-paired',
    pairedWithId: 'credit-due-diligence',
    isLive: false,
    statusTags: ['PAIRED API', '0.7109 AUC', '16 TESTS', 'VIDEO'],
    headlineMetrics: [
      { label: 'Test ROC-AUC', value: '0.7109', detail: '100k LendingClub', tone: 'cobalt' },
      { label: 'Default Recall', value: '68.37%', detail: 'Class-balanced C=0.1', tone: 'neutral' },
      { label: 'Test F1 Score', value: '0.436', detail: 'Outperforms RF generalization', tone: 'neutral' },
      { label: 'Verified Suite', value: '16 tests', detail: 'WoE + API contract suite', tone: 'emerald' },
    ],
    testSummary: {
      count: '16 passing tests',
      detail: 'Validates Laplace-smoothed WoEEncoder math, leakage-free pipeline transforms, and FastAPI schema contracts.',
    },
    overview: {
      problem:
        'Credit underwriting requires monotonic, auditable probability-of-default estimates trained on large imbalanced loan histories without overfitting high-cardinality categorical features.',
      architectureSummary:
        'Downstream scoring microservice processing LendingClub (2.26M raw -> 100k stratified sample) through a custom Laplace-smoothed WoEEncoder and class-balanced LogisticRegression(C=0.1).',
      keyHighlights: [
        'Custom Laplace-smoothed Weight of Evidence (WoE) encoder preserves monotonic risk log-odds and handles unseen categories.',
        'Selected LogisticRegression(C=0.1) over Random Forest after enforcing a strict 0.07 train-test generalization gap guardrail.',
        'Tracked with DagsHub experiment versioning and served over a typed FastAPI scoring contract.',
      ],
    },
    deepEngineering: {
      decisions: [
        {
          title: 'LogisticRegression(C=0.1) Selected Over Random Forest via 0.07 Guardrail',
          rationale:
            'Tree ensembles memorized LendingClub sub-grade noise, inflating train AUC while degrading out-of-sample calibration and exceeding the 0.07 train/test generalization cap.',
          tradeoff:
            'Accepted slightly lower raw non-linear capacity in exchange for calibrated log-odds and transparent WoE attribution.',
          invariant:
            'Train-to-test ROC-AUC delta remains strictly <= 0.07 across stratified validation splits.',
        },
        {
          title: 'Custom Laplace-Smoothed WoEEncoder Inside Scikit-Learn Pipeline',
          rationale:
            'Rare categorical loan purposes cause division-by-zero or extreme log-odds explosions without smoothing; fitting outside CV leaks target labels.',
          tradeoff:
            'Requires serialized encoder bins to stay locked alongside model weights in artifact registry.',
          invariant:
            'Laplace smoothing prevents infinite WoE values on sparse or unseen inference categories.',
        },
      ],
      failureModes: [
        'Unseen categorical value at inference -> Laplace-smoothed neutral fallback weight.',
        'Out-of-range numeric loan feature -> Pydantic schema validation rejects with HTTP 422.',
      ],
      stackTags: ['FastAPI', 'Scikit-Learn', 'WoEEncoder', 'LogisticRegression', 'DagsHub', 'pytest'],
    },
    links: {
      repoUrl: 'https://github.com/AdityaRanganekar/CreditRiskScoring',
      dagshubUrl: 'https://dagshub.com/AdityaRanganekar/CreditRiskScoring',
      youtubeId: '_TCX6QxFYPw',
      videoNotes: [
        'Walkthrough of LendingClub 2.26M -> 100k stratified sampling and WoEEncoder calibration.',
        'Comparison of LogisticRegression(C=0.1) vs. Random Forest under the 0.07 generalization guardrail.',
      ],
    },
  },
  {
    id: 'paysim-fraud',
    indexLabel: '03',
    title: 'PaySim Fraud Detection Pipeline',
    tagline: '6.36M-Row ETL, MongoDB $sample Reduction & XGBoost Drift Monitoring',
    category: 'mlops-core',
    isLive: false,
    statusTags: ['6.36M ROWS', '0.976 F1', '16 TESTS', 'VIDEO'],
    headlineMetrics: [
      { label: 'Test F1 / Recall', value: '0.976', detail: '98.97% recall', tone: 'emerald' },
      { label: 'ROC-AUC', value: '0.9992', detail: 'scale_pos_weight=24', tone: 'neutral' },
      { label: 'Memory Reduction', value: '96.73%', detail: 'MongoDB $sample ETL', tone: 'cobalt' },
      { label: 'Verified Suite', value: '16 tests', detail: 'ETL + KS drift + model', tone: 'emerald' },
    ],
    testSummary: {
      count: '16 passing tests',
      detail: 'Covers MongoDB aggregation sampling invariants, feature engineering, XGBoost inference, and 2-sample KS drift alerts.',
    },
    overview: {
      problem:
        'Financial transaction streams exhibit severe class imbalance (0.129% fraud across 6.36M PaySim records), making naive in-memory Pandas ETL crash-prone and model drift silent.',
      architectureSummary:
        'An end-to-end DVC + MLflow pipeline ingests 6.36M records into MongoDB, cuts working-set memory by 96.73% via server-side $sample, trains XGBClassifier(scale_pos_weight=24), and monitors covariate drift with 2-sample KS tests.',
      keyHighlights: [
        'Achieves 0.976 test F1, 98.97% fraud recall, and 0.9992 ROC-AUC on imbalanced mobile money transfers.',
        'Server-side MongoDB $sample pipeline avoids loading 6.36M raw rows into Python memory.',
        'Automated 2-sample Kolmogorov-Smirnov (KS) drift check guards production feature distributions.',
      ],
    },
    deepEngineering: {
      decisions: [
        {
          title: 'Server-Side MongoDB $sample Over Full-Dataset Pandas Ingestion',
          rationale:
            'Materializing 6.36M raw transaction rows in worker RAM creates OOM bottlenecks during routine retraining.',
          tradeoff:
            'Requires careful stratification so rare 0.129% fraud positives remain fully preserved alongside sampled negatives.',
          invariant:
            '96.73% memory footprint reduction verified while retaining high fraud-class recall (98.97%).',
        },
        {
          title: '2-Sample KS Drift Gate & DVC + MLflow Lineage',
          rationale:
            'High offline F1 degrades quickly when transaction amount distributions shift; unversioned datasets prevent reproducible rollbacks.',
          tradeoff:
            'Adds pre-inference distribution validation overhead per batch.',
          invariant:
            'Every training run logs DVC data hash, MLflow parameters, and KS statistic baselines.',
        },
      ],
      failureModes: [
        'Feature distribution shift beyond KS p-value threshold -> flags drift alert before silent score degradation.',
        'Extreme class imbalance -> mitigated via calibrated scale_pos_weight=24 rather than synthetic SMOTE distortion.',
      ],
      stackTags: ['XGBoost', 'MongoDB $sample', 'DVC', 'MLflow', 'KS Drift Test', 'DagsHub', 'pytest'],
    },
    links: {
      repoUrl: 'https://github.com/AdityaRanganekar/PaySimMLOpsArchitecture',
      dagshubUrl: 'https://dagshub.com/AdityaRanganekar/PaySimMLOpsArchitecture',
      youtubeId: 'ZUjsl2tyU4k',
      videoNotes: [
        'MongoDB $sample ETL benchmark reducing memory footprint by 96.73% across 6.36M PaySim rows.',
        'MLflow + DVC lineage and 2-sample KS drift inspection walkthrough.',
      ],
    },
  },
  {
    id: 'finbert-classifier',
    indexLabel: '04',
    title: 'Financial Phrase Classifier',
    tagline: 'Fine-Tuned ProsusAI/FinBERT Decoupled from Colab T4 to CPU Docker CD',
    category: 'mlops-core',
    isLive: false,
    statusTags: ['87.81% ACC', 'FINBERT', '12 TESTS', 'VIDEO'],
    headlineMetrics: [
      { label: 'Val Accuracy', value: '87.81%', detail: '0.8384 macro F1', tone: 'emerald' },
      { label: 'Parameters', value: '109.5M', detail: 'ProsusAI/FinBERT', tone: 'neutral' },
      { label: 'Runtime Image', value: 'CPU Slim', detail: 'python:3.12-slim -> EB', tone: 'cobalt' },
      { label: 'Verified Suite', value: '12 tests', detail: 'Inference + S3 artifact sync', tone: 'emerald' },
    ],
    testSummary: {
      count: '12 passing tests',
      detail: 'Verifies tokenizer alignment, deterministic 3-class sentiment inference, S3 artifact fetch, and container health checks.',
    },
    overview: {
      problem:
        'Shipping transformer sentiment classifiers into production often bundles multi-gigabyte CUDA runtime layers onto expensive GPU containers even when inference traffic only needs low-cost CPU serving.',
      architectureSummary:
        'Decouples 3-epoch Colab T4 GPU fine-tuning of ProsusAI/FinBERT (109.5M parameters) from a lean python:3.12-slim CPU Docker continuous deployment pipeline on AWS Elastic Beanstalk synced via AWS S3.',
      keyHighlights: [
        'Reaches 87.81% accuracy and 0.8384 macro F1 on financial sentiment classification.',
        'Artifact promotion via AWS S3 eliminates heavyweight GPU dependencies from the serving container.',
        'Automated 12-test suite validates inference contracts before Elastic Beanstalk rollout.',
      ],
    },
    deepEngineering: {
      decisions: [
        {
          title: 'Decoupled T4 Training -> S3 Artifact Store -> CPU-Only Docker CD',
          rationale:
            'Running CUDA base images in serving inflates Docker image size and cloud hosting cost unnecessarily for low-batch text classification.',
          tradeoff:
            'Requires deterministic S3 checkpoint fetching and CPU PyTorch wheel pinning in CI/CD.',
          invariant:
            'Production container runs purely on python:3.12-slim with zero CUDA runtime dependencies.',
        },
      ],
      failureModes: [
        'Missing or corrupted S3 model weights at container boot -> startup health check fails loudly.',
        'Oversized financial headline token input -> deterministic max-length truncation preserves latency bounds.',
      ],
      stackTags: ['PyTorch', 'ProsusAI/FinBERT', 'AWS S3', 'Docker', 'AWS Elastic Beanstalk', 'pytest'],
    },
    links: {
      repoUrl: 'https://github.com/AdityaRanganekar/FinancialPhraseClassifier',
      dagshubUrl: 'https://dagshub.com/AdityaRanganekar/FinancialPhraseClassifier',
      youtubeId: 'PccgPA-CoOE',
      videoNotes: [
        '3-epoch T4 fine-tuning metrics (87.81% accuracy / 0.8384 macro F1) and S3 artifact sync.',
        'Lean python:3.12-slim CPU Docker deployment flow on AWS Elastic Beanstalk.',
      ],
    },
  },
];

export const CAREER_TWIN_DAG_NODES: DagNodeSpec[] = [
  {
    id: 'profile-agent',
    step: 1,
    name: 'ProfileAgent',
    role: 'JWT Auth & Candidate Evidence Loader',
    description:
      'Validates HS256 JWT credentials, enforces IDOR 403 session ownership isolation, and loads timestamped candidate engineering artifacts.',
    inputContract: 'HTTP request + HS256 JWT bearer + candidate artifact store',
    outputContract: 'Authenticated ProfileContext + timestamped skill evidence chunks',
    guardrail: 'Enforces HS256 JWT validation and immediate HTTP 403 IDOR tenant isolation.',
    mappedTests: 11,
    nextNodeIds: ['market-agent', 'gap-agent'],
  },
  {
    id: 'market-agent',
    step: 2,
    name: 'MarketAgent',
    role: 'Role Catalog & AHP Criteria Gate',
    description:
      'Resolves the target engineering role rubric and pairwise AHP criteria comparison matrices from the verified role catalog.',
    inputContract: 'Target role identifier + calibrated domain rubric catalog',
    outputContract: 'Locked role rubric + pairwise AHP comparison matrix',
    guardrail: 'Fail-closed HTTP 503 on unresolvable offline roles before scoring begins.',
    mappedTests: 9,
    nextNodeIds: ['jd-extractor'],
  },
  {
    id: 'jd-extractor',
    step: 3,
    name: 'JDExtractor',
    role: 'ONNX MiniLM-L6-v2 Semantic Retrieval',
    description:
      'Extracts structured competency vectors and runs local CPU ONNX MiniLM-L6-v2 cosine similarity without external embedding network calls.',
    inputContract: 'Role competencies + normalized candidate evidence chunks',
    outputContract: 'Raw semantic similarity tensor across projects and OSS PRs',
    guardrail: 'Continuous semantic ramp (0.45–0.78); similarities < 0.45 clamp cleanly to 0.',
    mappedTests: 7,
    nextNodeIds: ['gap-agent'],
  },
  {
    id: 'gap-agent',
    step: 4,
    name: 'GapAgent',
    role: '4.5-Yr Decay & AHP Eigenvector Scorer',
    description:
      'Applies 4.5-year exponential skill half-life decay and aggregates multi-criteria competency gaps via AHP principal eigenvectors.',
    inputContract: 'Profile timestamps + semantic tensor + AHP comparison matrix',
    outputContract: 'Calibrated composite rank score + consistency ratio (CR) telemetry',
    guardrail: 'Strictly asserts AHP CR < 0.10; validated at 0.9515 Spearman ρ (p = 2.28e-5).',
    mappedTests: 12,
    nextNodeIds: ['recommendation-agent'],
  },
  {
    id: 'recommendation-agent',
    step: 5,
    name: 'RecommendationAgent',
    role: 'Evidence-Bound Synthesis',
    description:
      'Generates prioritized gap remediations and project citations strictly constrained to verified artifact IDs and allowlisted evidence.',
    inputContract: 'Calibrated AHP gap scores + allowlisted provenance records',
    outputContract: 'Structured engineering dossier narrative + candidate citation IDs',
    guardrail: 'Blocks ungrounded synthetic claims by requiring explicit artifact provenance links.',
    mappedTests: 8,
    nextNodeIds: ['validator'],
  },
  {
    id: 'validator',
    step: 6,
    name: 'Validator',
    role: 'URL Provenance & Schema Verification',
    description:
      'Audits every emitted citation URL against the verified allowlist, enforces typed JSON schema contracts, and commits session trace logs.',
    inputContract: 'Synthesized narrative + citation URLs + request correlation ID',
    outputContract: 'Schema-verified response payload + 0.0% hallucinated URL audit log',
    guardrail: 'Guarantees 0.0% hallucinated URLs across all 54 automated verification tests.',
    mappedTests: 7,
    nextNodeIds: [],
  },
];

export const CREDIT_HITL_SCENARIOS: Record<HitlScenarioMode, CreditScenarioSpec> = {
  'low-risk': {
    mode: 'low-risk',
    label: 'Low-Risk Auto-Clear',
    applicantSummary: 'Tier-1 Mfg · Debt/EBITDA 1.8x · 5-Yr Audited',
    simulatedPd: '41.13%',
    thresholdRule: 'PD 41.13% < 50.0% policy ceiling -> Auto-Clear',
    initialRoute: ['extractor_node', 'scoring_node', 'route_after_scoring', 'synthesizer_node'],
    interruptsAtHitl: false,
    autoOutcomeLabel: 'Auto-Cleared Memorandum',
    authorizeOutcomeLabel: 'Auto-Cleared Memorandum',
    rejectOutcomeLabel: 'Declined · 409 Checkpoint Locked',
    sseEvents: [
      'event: extractor_node -> parsed 14 financial ratios & covenants',
      'event: scoring_node -> POST /predict_json (WoEEncoder + LogReg) -> PD: 41.13%',
      'event: route_after_scoring -> PD 41.13% < 50.0% ceiling -> bypass MemorySaver HITL',
      'event: synthesizer_node -> Auto-Cleared Memorandum committed (200 OK)',
    ],
  },
  'high-risk': {
    mode: 'high-risk',
    label: 'High-Risk HITL Escalation',
    applicantSummary: 'Leveraged Mid-Cap · Debt/EBITDA 4.9x · Margin Compression',
    simulatedPd: '86.06%',
    thresholdRule: 'PD 86.06% >= 50.0% policy ceiling -> Interrupt at MemorySaver Gate',
    initialRoute: ['extractor_node', 'scoring_node', 'route_after_scoring', 'human_review_node'],
    interruptsAtHitl: true,
    autoOutcomeLabel: 'INTERRUPT · AWAITING REVIEW',
    authorizeOutcomeLabel: 'Approved with Covenants',
    rejectOutcomeLabel: 'Declined · 409 Checkpoint Locked',
    sseEvents: [
      'event: extractor_node -> flagged leverage breach & margin compression',
      'event: scoring_node -> POST /predict_json (WoEEncoder + LogReg) -> PD: 86.06%',
      'event: route_after_scoring -> PD 86.06% >= 50.0% ceiling -> escalate to HITL Gate',
      'event: human_review_node -> MemorySaver checkpoint saved · INTERRUPT · AWAITING REVIEW',
    ],
  },
};

export const OPEN_SOURCE_LEDGER: OssContribution[] = [
  {
    id: 'vacanza-holidays',
    repo: 'vacanza/holidays',
    organization: 'Vacanza',
    prNumber: '#4352',
    prLabel: 'PR #4352',
    status: 'Merged',
    title: 'Netherlands (NL) UNOFFICIAL Holiday Category across 5 Gettext Locales & 4 JSON Snapshots',
    summary:
      'Implemented the Netherlands UNOFFICIAL holiday category spanning 1966–2050 across 5 GNU gettext .po locales and 4 JSON snapshots, passing 2 maintainer review rounds with 100.00% statement and branch coverage.',
    verificationMetrics: [
      { label: 'Branch Coverage', value: '100.00%', detail: 'Statement & branch', tone: 'emerald' },
      { label: 'Suite Tests', value: '42 / 8,699', detail: '42 NL · 8,699 total', tone: 'emerald' },
      { label: 'Locales & Snapshots', value: '5 / 4', detail: 'en_US, fy, nl, th, uk', tone: 'cobalt' },
    ],
    highlights: [
      'Added historical rule coverage for NL UNOFFICIAL observances across 1966–2050.',
      'Updated 5 GNU gettext .po locale catalogs (en_US, fy, nl, th, uk) and regenerated 4 JSON test snapshots.',
      'Verified 42 Netherlands tests within the 8,699-test suite at 100.00% statement and branch coverage across 2 review rounds.',
    ],
    prUrl: 'https://github.com/vacanza/holidays/pull/4352',
    repoUrl: 'https://github.com/vacanza/holidays',
  },
  {
    id: 'openvino-genai',
    repo: 'openvinotoolkit/openvino.genai',
    organization: 'Intel OpenVINO',
    prNumber: '#5133',
    prLabel: 'PR #5133',
    status: 'Merged',
    title: 'Strict positive_integer >= 1 CLI Validation & Unit Tests for --num-samples in whowhatbench & model-checker',
    summary:
      'Hardened CLI argument parsing across Intel OpenVINO GenAI evaluation tools by enforcing strict positive_integer >= 1 boundary checks for --num-samples and shipping standalone unit tests compatible with sparse-checkout CI isolation.',
    verificationMetrics: [
      { label: 'Invariant', value: '>= 1', detail: '--num-samples positive_integer', tone: 'cobalt' },
      { label: 'Tools Hardened', value: '2', detail: 'whowhatbench + model-checker', tone: 'neutral' },
      { label: 'CI Compatibility', value: 'Sparse', detail: 'Isolated test discovery', tone: 'emerald' },
    ],
    highlights: [
      'Eliminated silent invalid-zero and negative integer CLI inputs for --num-samples across whowhatbench and model-checker.',
      'Authored standalone unit test suites structured to pass cleanly inside Intel sparse-checkout CI runners.',
    ],
    prUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5133',
    repoUrl: 'https://github.com/openvinotoolkit/openvino.genai',
  },
];

export const PROOF_STACK_CATEGORIES: TechStackCategory[] = [
  {
    id: 'agentic-llm',
    title: 'Agentic & LLM Systems',
    description: 'Stateful orchestration, grounded retrieval, and interactive streaming interfaces.',
    skills: [
      {
        name: 'LangGraph',
        context: 'Powers stateful multi-node orchestration in Agentic Career Twin and the HITL Credit Due Diligence workbench.',
        provingIds: ['career-twin', 'credit-due-diligence'],
      },
      {
        name: 'Google Gemini',
        context: 'Drives grounded synthesis and real-time SSE agent streaming across both live agent deployments.',
        provingIds: ['career-twin', 'credit-due-diligence'],
      },
      {
        name: 'ONNX Runtime (FastEmbed)',
        context: 'Runs local CPU MiniLM-L6-v2 semantic retrieval with zero external embedding API latency.',
        provingIds: ['career-twin'],
      },
      {
        name: 'React & TypeScript',
        context: 'Delivers interactive DAG, SSE stream, and Human-in-the-Loop review interfaces for both live agent apps.',
        provingIds: ['career-twin', 'credit-due-diligence'],
      },
    ],
  },
  {
    id: 'mlops-inference',
    title: 'MLOps & Classical / Deep ML',
    description: 'Calibrated risk models, imbalanced fraud pipelines, transformer fine-tuning, and experiment tracking.',
    skills: [
      {
        name: 'Scikit-learn & XGBoost',
        context: 'Covers calibrated WoE Logistic Regression, XGBoost fraud detection (0.976 F1), and evaluation math.',
        provingIds: ['career-twin', 'credit-risk-api', 'paysim-fraud'],
      },
      {
        name: 'PyTorch / FinBERT',
        context: 'Fine-tuned ProsusAI/FinBERT (109.5M params) to 87.81% accuracy for financial sentiment inference.',
        provingIds: ['finbert-classifier'],
      },
      {
        name: 'MLflow & DagsHub',
        context: 'Tracks datasets, parameters, and reproducible training runs across the credit scoring, fraud, and NLP pipelines.',
        provingIds: ['credit-risk-api', 'paysim-fraud', 'finbert-classifier'],
      },
    ],
  },
  {
    id: 'backend-data',
    title: 'Backend, Data & Cloud Infra',
    description: 'Typed API services, containerized serving, database engineering, and AWS deployment.',
    skills: [
      {
        name: 'FastAPI',
        context: 'Serves typed, fail-closed inference and agent orchestration endpoints across all five portfolio systems.',
        provingIds: ['career-twin', 'credit-due-diligence', 'credit-risk-api', 'paysim-fraud', 'finbert-classifier'],
      },
      {
        name: 'Docker',
        context: 'Packages reproducible CPU inference and API runtimes across every deployed system and pipeline.',
        provingIds: ['career-twin', 'credit-due-diligence', 'credit-risk-api', 'paysim-fraud', 'finbert-classifier'],
      },
      {
        name: 'AWS (S3, ECR, EC2, EB, Amplify)',
        context: 'Hosts Amplify frontends, S3 artifact registries, ECR images, and Elastic Beanstalk / EC2 serving stacks.',
        provingIds: ['credit-due-diligence', 'credit-risk-api', 'paysim-fraud', 'finbert-classifier'],
      },
      {
        name: 'MongoDB',
        context: 'Stores loan and transaction datasets and cuts 6.36M-row ETL memory by 96.73% via server-side aggregation.',
        provingIds: ['credit-risk-api', 'paysim-fraud'],
      },
      {
        name: 'PostgreSQL (Neon)',
        context: 'Persists authenticated session records and tenant-isolated evaluation state for Agentic Career Twin.',
        provingIds: ['career-twin'],
      },
    ],
  },
  {
    id: 'testing-oss',
    title: 'Testing, CI/CD & Upstream OSS',
    description: 'Automated test suites, trajectory evaluations, CI pipelines, and maintainer-reviewed upstream PRs.',
    skills: [
      {
        name: 'GitHub Actions CI/CD',
        context: 'Automates test verification, container builds, and deployment checks across all five engineering projects.',
        provingIds: ['career-twin', 'credit-due-diligence', 'credit-risk-api', 'paysim-fraud', 'finbert-classifier'],
      },
      {
        name: 'pytest & Automated Evals',
        context: 'Verifies invariants, branch coverage, and agent routing across all five projects and both merged OSS PRs.',
        provingIds: [
          'career-twin',
          'credit-due-diligence',
          'credit-risk-api',
          'paysim-fraud',
          'finbert-classifier',
          'vacanza-holidays',
          'openvino-genai',
        ],
      },
      {
        name: 'Upstream OSS & CLI Engineering',
        context: 'Delivered maintainer-reviewed PRs in Intel OpenVINO GenAI (#5133) and vacanza/holidays (#4352).',
        provingIds: ['openvino-genai', 'vacanza-holidays'],
      },
    ],
  },
];

export const EDUCATION: EducationRecord = {
  degree: 'B.Tech in Artificial Intelligence & Data Science',
  institution: "BRACT's Vishwakarma Institute of Information Technology (VIIT)",
  location: 'Pune, India',
  cgpa: '8.37 CGPA',
  graduation: 'Expected May 2027',
};

export const CERTIFICATIONS: CertificationRecord[] = [
  {
    name: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
    issuer: 'Oracle',
    badgeLabel: 'Verified Credential',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=3D8322A93A55CD58A00022020EB3C679C76E810AA170DF982953658F03D5EBB9',
  },
  {
    name: 'Agentic AI Certified Foundations Associate',
    issuer: 'Oracle',
    badgeLabel: 'Verified Credential',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=E128107A3B2E9D7035122FD73A375157BBAA0B5D7EF2CEB36BEACE2731449208',
  },
  {
    name: 'HackerRank Advanced SQL',
    issuer: 'HackerRank',
    badgeLabel: 'Verified Credential',
    credentialUrl: 'https://www.hackerrank.com/certificates/16751acd130f',
  },
];

export const TWIN_STARTER_PROMPTS: string[] = [
  'What are your strongest AI and backend skills?',
  'Walk me through your two live agent projects.',
  'How did you build and deploy your MLOps pipelines?',
  'Tell me about your merged open-source PRs.',
];

export const TWIN_FALLBACK_ENTRIES: TwinFallbackEntry[] = [
  {
    id: 'skills-fallback',
    keywords: ['strongest', 'skills', 'backend', 'stack', 'fastapi', 'docker', 'aws', 'postgres', 'neon'],
    answerMarkdown: [
      'I pair **FastAPI**, **Docker**, and **GitHub Actions CI/CD** across all five production systems with stateful **LangGraph** orchestration and **AWS** cloud deployment:',
      '- **Applied AI & Agents:** I build multi-node **LangGraph** workflows with **Google Gemini**, local **ONNX Runtime** embeddings, **PyTorch / FinBERT**, and **Scikit-learn & XGBoost**.',
      '- **Backend & Data:** I ship fail-closed **FastAPI** services backed by **PostgreSQL (Neon)**, **MongoDB**, and **AWS** (S3, ECR, EC2, Elastic Beanstalk, Amplify).',
      '- **Verification:** I cover every project and upstream PR with **pytest** suites, automated trajectory evals, and **MLflow & DagsHub** tracking.',
    ].join('\n\n'),
    actionChips: [
      { type: 'scroll-section', label: 'View Proof-Linked Stack', sectionId: 'stack' },
      { type: 'open-dossier', label: 'Open Career Twin Dossier', systemId: 'career-twin' },
    ],
  },
  {
    id: 'live-agents-fallback',
    keywords: ['live agent', 'agent projects', 'two live', 'live'],
    answerMarkdown: [
      'I have two live **LangGraph** applications in production, each pairing LLM reasoning with strict deterministic guardrails:',
      '- **Agentic Career Twin:** Matches candidate evidence to role rubrics using local ONNX embeddings and mathematical calibration (**0.9515** Spearman correlation, **0.0%** hallucinated URLs, **54** tests).',
      '- **Corporate Credit Due Diligence Agent:** Streams live underwriting telemetry from a paired FastAPI risk model and pauses high-risk borrowers for human sign-off, locking rejected cases with an immutable HTTP 409 guard (**19** tests + **11** evals).',
    ].join('\n\n'),
    actionChips: [
      { type: 'open-dossier', label: 'Open Career Twin Dossier', systemId: 'career-twin' },
      { type: 'open-dossier', label: 'Open Credit Agent Dossier', systemId: 'credit-due-diligence' },
      { type: 'run-hitl-demo', label: 'Simulate High-Risk HITL Gate', mode: 'high-risk' },
    ],
  },
  {
    id: 'career-twin-fallback',
    keywords: ['career twin', 'dag', '6-node', 'spearman', '0.9515', 'onnx', 'minilm', 'ahp', '54'],
    answerMarkdown: [
      'I built **Agentic Career Twin** as a live 6-node **LangGraph** evaluator so scores stay calibrated and every cited link is real:',
      '- **Local Retrieval & Scoring:** Combines CPU **ONNX MiniLM-L6-v2** retrieval, recency decay, and AHP eigenvector weights to hit **0.9515** Spearman rank correlation.',
      '- **Production Guardrails:** Enforces **0.0%** hallucinated URLs, JWT session isolation, fail-closed HTTP 503 role checks, and **54** passing tests.',
    ].join('\n\n'),
    actionChips: [
      { type: 'open-dossier', label: 'Open Career Twin Dossier', systemId: 'career-twin' },
      { type: 'scroll-section', label: 'Inspect 6-Node DAG', sectionId: 'career-twin-dag' },
    ],
  },
  {
    id: 'credit-hitl-fallback',
    keywords: ['credit', 'hitl', 'memorysaver', '409', 'woe', 'lendingclub', '0.7109', 'sse', 'microservice'],
    answerMarkdown: [
      'My **Corporate Credit Due Diligence Agent** and **Credit Risk Scoring API** split LLM orchestration from risk math across two FastAPI services:',
      '- **Human-in-the-Loop Workbench:** Streams real-time **Google Gemini** progress over SSE, calls `/predict_json`, and pauses high-risk deals using checkpointed state (MemorySaver) (**19** tests + **11** trajectory evals).',
      '- **Calibrated Scoring API:** Trains a Laplace-smoothed WoE Logistic Regression model on LendingClub loans (**0.7109** ROC-AUC, **68.37%** default recall, **16** tests).',
    ].join('\n\n'),
    actionChips: [
      { type: 'run-hitl-demo', label: 'Simulate High-Risk HITL Gate', mode: 'high-risk' },
      { type: 'open-dossier', label: 'Open Credit Agent Dossier', systemId: 'credit-due-diligence' },
      { type: 'open-dossier', label: 'Open Credit Risk API Dossier', systemId: 'credit-risk-api' },
    ],
  },
  {
    id: 'mlops-fallback',
    keywords: ['mlops', 'pipelines', 'deploy', 'paysim', 'fraud', '6.36m', 'mongodb', 'xgboost', '0.976', 'finbert', '87.81', 'docker', 's3'],
    answerMarkdown: [
      'I build reproducible, cost-aware MLOps pipelines tracked with **DVC**, **MLflow**, and **DagsHub** and deployed via **Docker** and **AWS**:',
      '- **PaySim Fraud Detection Pipeline:** Cuts **6.36M**-row ETL memory by **96.73%** in MongoDB, trains XGBoost to **0.976** F1 and **98.97%** recall, and guards production batches with drift checks (**16** tests).',
      '- **Financial Phrase Classifier:** Fine-tunes **ProsusAI/FinBERT** on GPU (**87.81%** accuracy, **0.8384** macro F1), syncs weights through AWS S3, and ships a lean CPU Docker image on Elastic Beanstalk (**12** tests).',
    ].join('\n\n'),
    actionChips: [
      { type: 'open-dossier', label: 'Inspect PaySim Fraud Dossier', systemId: 'paysim-fraud' },
      { type: 'open-dossier', label: 'Inspect FinBERT Dossier', systemId: 'finbert-classifier' },
    ],
  },
  {
    id: 'oss-fallback',
    keywords: ['open source', 'open-source', 'oss', 'prs', 'merged', 'intel', 'openvino', 'vacanza', 'holidays', '4352'],
    answerMarkdown: [
      'I have two merged, maintainer-reviewed open-source pull requests:',
      '- **Intel openvino.genai (PR #5133):** Added strict `--num-samples` positive-integer validation and standalone unit tests across `whowhatbench` and `model-checker` for sparse-checkout CI.',
      '- **vacanza/holidays (PR #4352):** Shipped Netherlands unofficial holidays (1966–2050) across 5 gettext locales and 4 JSON snapshots with **100.00%** branch coverage across **42** NL tests (**8,699** suite total).',
    ].join('\n\n'),
    actionChips: [
      { type: 'scroll-section', label: 'Jump to Open Source Ledger', sectionId: 'open-source' },
      { type: 'scroll-section', label: 'View Proof-Linked Stack', sectionId: 'stack' },
    ],
  },
];

export const TWIN_GENERAL_FALLBACK: TwinFallbackEntry = {
  id: 'general-fallback',
  keywords: [],
  answerMarkdown: [
    "I'm **Aditya Manoj Ranganekar**, an Applied AI, Agentic Systems, and MLOps Engineer in Pune, India (B.Tech AI & Data Science, VIIT Pune, **8.37** CGPA, Expected May 2027).",
    'My work spans two live **LangGraph** apps (**Agentic Career Twin** at **0.9515** Spearman correlation and the **Corporate Credit Due Diligence Agent** with HITL checkpoints), production **PaySim Fraud** (**0.976** F1) and **FinBERT** (**87.81%** accuracy) pipelines, and merged PRs in **Intel OpenVINO GenAI** and **vacanza/holidays**.',
  ].join('\n\n'),
  actionChips: [
    { type: 'open-dossier', label: 'Open Career Twin Dossier', systemId: 'career-twin' },
    { type: 'run-hitl-demo', label: 'Simulate High-Risk HITL Gate', mode: 'high-risk' },
    { type: 'scroll-section', label: 'Jump to Open Source Ledger', sectionId: 'open-source' },
  ],
};
