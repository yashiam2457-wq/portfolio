export type ProjectStatus = 
  | 'Production Stable' 
  | 'Release Candidate' 
  | 'Validated Prototype' 
  | 'Active Research' 
  | 'Staged Integration'
  | 'In Progress';

export type MilestoneStatus = 
  | 'Completed' 
  | 'Hardware Verified' 
  | 'In Progress' 
  | 'Planned' 
  | 'Partially Implemented';

export interface ProjectSubsystem {
  name: string;
  responsibility: string;
  evidence: string;
  status: 'operational' | 'in_progress' | 'verified';
}

export interface TechnicalExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export interface TechDecision {
  choice: string;
  rationale: string;
  alternativeConsidered: string;
}

export interface EngineeringChallenge {
  challenge: string;
  solution: string;
  measuredOutcome: string;
}

export interface RuntimeProof {
  title: string;
  subtitle: string;
  badge: string;
  command?: string;
  runningLogs: string[];
  terminalHighlights?: { label: string; value: string }[];
}

export interface MetricHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  codename: string;
  version: string;
  category: 'Operating Systems' | 'AI / Knowledge Graphs' | 'Quantitative Finance' | 'Computer Vision' | 'Autonomous Agents' | 'Cloud Platforms';
  tagline: string;
  headlineSummary: string;
  domains: string[];
  techStack: string[];
  status: ProjectStatus;
  period: string;
  liveUrl?: string;
  githubUrl?: string;
  runtimeProof?: RuntimeProof;
  metrics: MetricHighlight[];
  problemStatement: string;
  architecturalOverview: string;
  subsystems: ProjectSubsystem[];
  techDecisions: TechDecision[];
  challenges: EngineeringChallenge[];
  validationDetails: {
    method: string;
    command: string;
    evidence: string;
    qemuTested?: boolean;
    unitTestPassRate?: string;
  };
  limitations: string[];
  nextMilestones: string[];
  artifacts?: {
    name: string;
    type: string;
    hash?: string;
  }[];
}

export interface Milestone {
  id: string;
  projectId: string;
  projectTitle: string;
  phase: string;
  name: string;
  objective: string;
  workDone: string[];
  technologies: string[];
  validationMethod: string;
  status: MilestoneStatus;
  technicalSignificance: string;
}

export interface SkillItem {
  name: string;
  category: string;
  verifiedIn: string[];
  depth: 'Core / Production' | 'Advanced' | 'Working';
  highlights: string;
}

export interface ResearchDecisionItem {
  id: string;
  title: string;
  project: string;
  domain: string;
  decision: string;
  context: string;
  tradeOff: string;
  citation?: string;
  implementationAnchor: string;
}

export interface EvidenceRecord {
  id: string;
  project: string;
  artifactName: string;
  verificationType: 'QEMU Boot Telemetry' | 'Automated Test Suite' | 'Empirical Benchmark' | 'Cryptographic Attestation' | 'Hardware Probe';
  status: 'VERIFIED' | 'PASSING' | 'ATTESTED';
  commandExecuted: string;
  evidenceSnippet: string;
  sha256?: string;
}
