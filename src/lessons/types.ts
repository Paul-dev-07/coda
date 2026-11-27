/**
 * A lesson is a list of steps. Each step explains one idea, gives the learner
 * some starter code, and checks their code with simple rules.
 *
 * To add a lesson: create a file next to this one and register it in index.ts.
 */
export type Check = {
  /** Shown to the learner, e.g. "Render a <Text> component". */
  label: string;
  /** Returns true when the learner's code satisfies this check. */
  test: (code: string) => boolean;
};

export type Step = {
  title: string;
  /** Explanation written in Markdown. */
  body: string;
  /** Code placed in the editor when the step starts. */
  starterCode: string;
  checks: Check[];
  /** Optional nudge shown when the learner asks for help. */
  hint?: string;
};

export type Lesson = {
  slug: string;
  title: string;
  /** One sentence shown on the lesson card. */
  summary: string;
  level: "beginner" | "intermediate";
  /** Rough time in minutes. */
  minutes: number;
  steps: Step[];
};

/** Removes comments and collapses whitespace so checks are less fragile. */
export function normalize(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "")
    .replace(/\s+/g, " ");
}

/** Builds a check that passes when the normalized code matches a pattern. */
export function has(label: string, pattern: RegExp): Check {
  return { label, test: (code) => pattern.test(normalize(code)) };
}
