import type { KitInput, KitOutput, AgentContext, AgentResult, KitTaskType } from "./types";

export type { KitInput, KitOutput, AgentContext, AgentResult, KitTaskType };
export { KIT_TASK_TYPES } from "./types";

/**
 * Kit C. — Proof-of-Skill Lead
 *
 * Verifies declared skills against actual evidence: CV, portfolio, GitHub, certifications.
 * Produces verified vs. declared skill comparison, evidence quality score (0–100),
 * gap analysis, and granular proof items per skill with strength rating.
 *
 * Supports form mode, chat mode, and manual task mode.
 * Does not require human review by default.
 *
 * Licensed implementation — available via the MissionOS platform.
 * Contact: team@oppdrag.tech | https://oppdrag.tech/missionos
 */
export async function runKitAgent(
  _input: KitInput,
  _context?: AgentContext,
  _userId?: string
): Promise<AgentResult<KitOutput>> {
  throw new Error(
    "Kit C. requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runKitChat(params: {
  message: string;
  conversationId?: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{ conversationId: string; reply: string; requiresHumanReview: boolean }> {
  void params;
  throw new Error(
    "Kit C. chat mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

export async function runKitTask(params: {
  taskType: KitTaskType;
  instruction: string;
  input: KitInput;
  context?: AgentContext;
  userId?: string;
}): Promise<AgentResult<KitOutput>> {
  void params;
  throw new Error(
    "Kit C. task mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}
