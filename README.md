# Kit C. — Proof-of-Skill Lead

> **MissionOS AI Agent** · Part of the [Oppdrag](https://oppdrag.tech) platform

Kit C. verifies declared skills against actual evidence. Given a CV, portfolio, GitHub profile, and certifications, Kit computes an evidence quality score, identifies gaps between declared and verifiable skills, and produces granular proof items per skill with strength ratings (weak / moderate / strong).

---

## Role

| Field | Value |
|-------|-------|
| **Agent key** | `kit` |
| **Role (FR)** | Responsable Preuve de Compétence |
| **Role (EN)** | Proof-of-Skill Lead |
| **Human review** | Not required by default |
| **Supported modes** | Form · Chat · Task |
| **LLM providers** | OpenAI · Anthropic · Mistral · Mock |

---

## Input

```typescript
interface KitInput {
  declaredSkills: string[];    // Required — skills the expert claims
  cvText?: string;             // Raw CV or LinkedIn text
  portfolioUrl?: string;
  githubUrl?: string;
  certifications?: string[];   // e.g. ["AWS SAA 2024", "CKA 2023"]
  experiences?: string;        // Work experience narrative
}
```

## Output

```typescript
interface KitOutput {
  declaredSkills: string[];
  verifiedSkills: string[];           // Subset with supporting evidence
  evidenceQualityScore: number;       // 0–100
  evidenceGaps: string[];             // Declared but not evidenced
  proofItems: Array<{
    skill: string;
    evidence: string;
    strength: "weak" | "moderate" | "strong";
  }>;
  verificationSummary: string;
  recommendation: string;
  confidenceScore: number;
}
```

---

## Task Types

| Task | Description |
|------|-------------|
| `review_skill_evidence` | Full skill evidence review |
| `verify_declared_skills` | Cross-reference declared vs. evidenced |
| `generate_proof_of_skill_report` | Structured proof report |
| `identify_evidence_gaps` | Gaps between claims and evidence |
| `rate_evidence_quality` | Quality score with breakdown |

---

## License

`UNLICENSED` — Implementation is proprietary to [Oppdrag](https://oppdrag.tech).  
Contact **team@oppdrag.tech** to access the MissionOS platform.
