// ─── Kit C. — Proof-of-Skill Lead ─────────────────────────────────────────────
// Part of the MissionOS AI Agent Platform by Oppdrag

export interface KitInput {
  /** Skills declared by the expert */
  declaredSkills: string[];
  /** Raw CV or LinkedIn text */
  cvText?: string;
  /** Portfolio or personal website URL */
  portfolioUrl?: string;
  /** GitHub profile URL */
  githubUrl?: string;
  /** List of certifications (name + year) */
  certifications?: string[];
  /** Work experience narrative */
  experiences?: string;
}

export type EvidenceStrength = "weak" | "moderate" | "strong";

export interface ProofItem {
  skill: string;
  evidence: string;
  strength: EvidenceStrength;
}

export interface KitOutput {
  declaredSkills: string[];
  /** Skills that could be verified against provided evidence */
  verifiedSkills: string[];
  /** Overall quality of evidence provided: 0–100 */
  evidenceQualityScore: number;
  /** Skills declared but with no supporting evidence */
  evidenceGaps: string[];
  /** Granular proof items per skill */
  proofItems: ProofItem[];
  verificationSummary: string;
  recommendation: string;
  confidenceScore: number;
}

export interface AgentContext {
  missionId?: string;
  expertId?: string;
  companyId?: string;
  freeTextContext?: string;
  source?: "manual_chat" | "form" | "admin" | "cockpit";
}

export interface AgentResult<T = Record<string, unknown>> {
  success: boolean;
  agentRunId: string;
  output: T;
  requiresHumanReview: boolean;
  error?: string;
}

export const KIT_TASK_TYPES = [
  "review_skill_evidence",
  "verify_declared_skills",
  "generate_proof_of_skill_report",
  "identify_evidence_gaps",
  "rate_evidence_quality",
] as const;

export type KitTaskType = (typeof KIT_TASK_TYPES)[number];
