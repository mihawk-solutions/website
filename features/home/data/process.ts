import type { ProcessStepDef } from "../types";

/** Titles and descriptions come from messages: `process.steps.<id>`. */
export const PROCESS_STEPS: ProcessStepDef[] = [
  { id: "discover", step: "01", isFinal: false },
  { id: "design", step: "02", isFinal: false },
  { id: "develop", step: "03", isFinal: false },
  { id: "deploy", step: "04", isFinal: true },
];
