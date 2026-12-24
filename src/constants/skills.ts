import type { SkillGroup } from "@/types";

export const SKILL_GROUPS: { value: SkillGroup; label: string; blurb: string }[] = [
  { value: "frontend", label: "Frontend Development", blurb: "Interfaces people use every day." },
  { value: "backend", label: "Backend Development", blurb: "APIs, jobs and the logic behind them." },
  { value: "database", label: "Database", blurb: "Modelling, querying, keeping data honest." },
  { value: "tools", label: "Tools & Workflow", blurb: "How the work gets shipped." },
  { value: "other", label: "Other Technical Skills", blurb: "Everything that doesn't fit a box." },
];
