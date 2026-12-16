export type SystemId =
  | 'career-twin'
  | 'credit-due-diligence'
  | 'credit-risk-api'
  | 'paysim-fraud'
  | 'finbert-classifier';

export type OssContributionId = 'openvino-genai' | 'vacanza-holidays';

export type ProofTargetId = SystemId | OssContributionId;

export type SemanticTone = 'emerald' | 'amber' | 'cobalt' | 'neutral';

export type SystemCategory = 'flagship' | 'flagship-paired' | 'mlops-core';

export interface TelemetryMetric {
  label: string;
  value: string;
  detail?: string;
  tone?: SemanticTone;
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
  tradeoff: string;
  invariant: string;
}

export interface SystemLinks {
  liveUrl?: string;
  repoUrl?: string;
  dagshubUrl?: string;
  youtubeId?: string;
  videoDuration?: string;
  videoNotes?: string[];
}

export interface ProjectDossier {
  id: SystemId;
  indexLabel: string;
  title: string;
  tagline: string;
  category: SystemCategory;
  pairedWithId?: SystemId;
  isLive: boolean;
  hasHitlGate?: boolean;
  statusTags: string[];
  headlineMetrics: TelemetryMetric[];
  testSummary: {
    count: string;
    detail: string;
  };
  overview: {
    problem: string;
    architectureSummary: string;
    keyHighlights: string[];
  };
  deepEngineering: {
    decisions: EngineeringDecision[];
    failureModes: string[];
    stackTags: string[];
  };
  links: SystemLinks;
}

export interface DagNodeSpec {
  id: string;
  step: number;
  name: string;
  role: string;
  description: string;
  inputContract: string;
  outputContract: string;
  guardrail: string;
  mappedTests: number;
  nextNodeIds: string[];
}

export type HitlScenarioMode = 'low-risk' | 'high-risk';

export type CreditGraphNodeId =
  | 'extractor_node'
  | 'scoring_node'
  | 'route_after_scoring'
  | 'human_review_node'
  | 'synthesizer_node';

export interface CreditScenarioSpec {
  mode: HitlScenarioMode;
  label: string;
  applicantSummary: string;
  simulatedPd: string;
  thresholdRule: string;
  initialRoute: CreditGraphNodeId[];
  interruptsAtHitl: boolean;
  autoOutcomeLabel: string;
  authorizeOutcomeLabel: string;
  rejectOutcomeLabel: string;
  sseEvents: string[];
}

export interface OssContribution {
  id: OssContributionId;
  repo: string;
  organization: string;
  prNumber: string;
  prLabel: string;
  status: 'Merged';
  title: string;
  summary: string;
  verificationMetrics: TelemetryMetric[];
  highlights: string[];
  prUrl: string;
  repoUrl: string;
}

export interface TechSkillItem {
  name: string;
  context: string;
  provingIds: ProofTargetId[];
}

export interface TechStackCategory {
  id: string;
  title: string;
  description: string;
  skills: TechSkillItem[];
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  cgpa: string;
  graduation: string;
}

export interface CertificationRecord {
  name: string;
  issuer: string;
  credentialUrl?: string;
  badgeLabel: string;
}

export type TwinActionChip =
  | {
      type: 'open-dossier';
      label: string;
      systemId: SystemId;
    }
  | {
      type: 'scroll-section';
      label: string;
      sectionId: string;
    }
  | {
      type: 'run-hitl-demo';
      label: string;
      mode: HitlScenarioMode;
    };

export interface TwinFallbackEntry {
  id: string;
  keywords: string[];
  answerMarkdown: string;
  actionChips: TwinActionChip[];
}
