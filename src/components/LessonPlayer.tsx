"use client";

import {
  SandpackCodeEditor,
  SandpackPreview,
  SandpackProvider,
  useActiveCode,
} from "@codesandbox/sandpack-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Markdown from "react-markdown";
import { getLesson, lessons } from "@/lessons";
import type { Check } from "@/lessons/types";
import { stepKey, useProgress } from "@/lib/progress";
import { codaTheme } from "./editorTheme";

/** Files the learner never sees: they boot react-native-web in the preview. */
const hiddenFiles = {
  "/index.js": {
    hidden: true,
    code: `import "./styles.css";
import { AppRegistry } from "react-native";
import App from "./App";

AppRegistry.registerComponent("App", () => App);
AppRegistry.runApplication("App", { rootTag: document.getElementById("root") });
`,
  },
  "/styles.css": {
    hidden: true,
    code: `html, body, #root { height: 100%; margin: 0; }
#root { display: flex; }
body { font-family: -apple-system, system-ui, sans-serif; background: #fff; }`,
  },
  "/package.json": {
    hidden: true,
    code: JSON.stringify(
      {
        main: "/index.js",
        dependencies: {
          react: "18.3.1",
          "react-dom": "18.3.1",
          "react-native-web": "0.19.13",
          "react-scripts": "^5.0.0",
        },
        alias: { "react-native": "react-native-web" },
      },
      null,
      2,
    ),
  },
};

const noopSubscribe = () => () => {};
/** False during server rendering, true once the page runs in the browser. */
function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function LessonPlayer({ slug }: { slug: string }) {
  const lesson = getLesson(slug)!;
  const hydrated = useHydrated();
  const { progress, markDone, saveCode } = useProgress();
  const [stepIndex, setStepIndex] = useState(0);
  const step = lesson.steps[stepIndex];
  const key = stepKey(slug, stepIndex);

  const nextLesson = lessons[lessons.findIndex((l) => l.slug === slug) + 1];
  const isStepDone = (i: number) => progress.done.includes(stepKey(slug, i));
  const doneCount = lesson.steps.filter((_, i) => isStepDone(i)).length;

  const onCode = useCallback((code: string) => saveCode(key, code), [key, saveCode]);
  const onPass = useCallback(() => markDone(key), [key, markDone]);

  // Start from the learner's saved code if they already worked on this step.
  // The provider is keyed by step, so this is only read when a step opens.
  const initialCode = progress.code[key] ?? step.starterCode;

  // The editor and live preview only run in the browser.
  if (!hydrated) {
    return (
      <div className="grid h-dvh place-items-center text-sm text-white/40">Loading lesson…</div>
    );
  }

  return (
    <div className="lesson-root flex h-dvh flex-col">
      <header className="flex items-center gap-4 border-b border-white/10 px-5 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          <span className="text-gradient">coda</span>
        </Link>
        <span className="text-white/30">/</span>
        <span className="truncate text-sm text-white/70">{lesson.title}</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-white/50">
            {doneCount}/{lesson.steps.length} steps
          </span>
          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
              initial={false}
              animate={{ width: `${(doneCount / lesson.steps.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
        </div>
      </header>

      <SandpackProvider
        key={key}
        template="react"
        theme={codaTheme}
        files={{ ...hiddenFiles, "/App.js": { code: initialCode, active: true } }}
        options={{ activeFile: "/App.js", visibleFiles: ["/App.js"], recompileDelay: 400 }}
      >
        <div className="grid h-full grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(300px,1fr)_minmax(360px,1.3fr)_auto] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
          <aside className="flex min-h-0 flex-col border-b border-white/10 lg:border-r lg:border-b-0">
            <div className="flex gap-1.5 px-5 pt-5">
              {lesson.steps.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setStepIndex(i)}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i === stepIndex
                      ? "bg-white"
                      : isStepDone(i)
                        ? "bg-emerald-400/80"
                        : "bg-white/15 hover:bg-white/30"
                  }`}
                />
              ))}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-xs font-medium tracking-widest text-violet-300 uppercase">
                    Step {stepIndex + 1} of {lesson.steps.length}
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight">{step.title}</h1>
                  <div className="prose-coda mt-4">
                    <Markdown>{step.body}</Markdown>
                  </div>
                </motion.div>
              </AnimatePresence>
              <Goals checks={step.checks} hint={step.hint} onCode={onCode} onPass={onPass} />
            </div>
            <StepNav
              canGoBack={stepIndex > 0}
              isLast={stepIndex === lesson.steps.length - 1}
              isDone={isStepDone(stepIndex)}
              nextLesson={nextLesson?.slug}
              onBack={() => setStepIndex(stepIndex - 1)}
              onNext={() => setStepIndex(stepIndex + 1)}
            />
          </aside>

          <section className="h-[360px] border-b border-white/10 lg:h-auto lg:min-h-0 lg:border-r lg:border-b-0">
            <SandpackCodeEditor showLineNumbers showTabs={false} style={{ height: "100%" }} />
          </section>

          <section className="flex items-center justify-center bg-black/20 p-6 lg:px-10">
            <Phone>
              <SandpackPreview
                showOpenInCodeSandbox={false}
                showRefreshButton={false}
                style={{ height: "100%" }}
              />
            </Phone>
          </section>
        </div>
      </SandpackProvider>
    </div>
  );
}

/** Runs the step's checks against the code in the editor, live. */
function Goals({
  checks,
  hint,
  onCode,
  onPass,
}: {
  checks: Check[];
  hint?: string;
  onCode: (code: string) => void;
  onPass: () => void;
}) {
  const { code } = useActiveCode();
  const [showHint, setShowHint] = useState(false);
  const results = checks.map((check) => {
    try {
      return check.test(code);
    } catch {
      return false;
    }
  });
  const allPassed = results.every(Boolean);

  useEffect(() => onCode(code), [code, onCode]);
  useEffect(() => {
    if (allPassed) onPass();
  }, [allPassed, onPass]);

  return (
    <div className="mt-6 space-y-2">
      <p className="text-xs font-medium tracking-widest text-white/40 uppercase">Goals</p>
      {checks.map((check, i) => (
        <div
          key={check.label}
          className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors duration-300 ${
            results[i]
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
              : "border-white/10 bg-white/[0.03] text-white/70"
          }`}
        >
          <motion.span
            animate={results[i] ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            className={`grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
              results[i] ? "bg-emerald-400 text-emerald-950" : "border border-white/25"
            }`}
          >
            {results[i] ? "✓" : ""}
          </motion.span>
          {check.label}
        </div>
      ))}
      <AnimatePresence>
        {allPassed && (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pt-2 text-sm font-medium text-emerald-300"
          >
            Nice work! You can move on. 🎉
          </motion.p>
        )}
      </AnimatePresence>
      {hint && !allPassed && (
        <div className="pt-2">
          {showHint ? (
            <p className="rounded-xl bg-violet-500/10 px-3 py-2.5 text-sm text-violet-100">💡 {hint}</p>
          ) : (
            <button
              onClick={() => setShowHint(true)}
              className="text-sm text-violet-300 hover:text-violet-200"
            >
              Need a hint?
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function StepNav(props: {
  canGoBack: boolean;
  isLast: boolean;
  isDone: boolean;
  nextLesson?: string;
  onBack: () => void;
  onNext: () => void;
}) {
  const primary =
    "rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
      <button
        onClick={props.onBack}
        disabled={!props.canGoBack}
        className="text-sm text-white/60 hover:text-white disabled:invisible"
      >
        ← Back
      </button>
      {props.isLast ? (
        <Link
          href={props.nextLesson ? `/learn/${props.nextLesson}` : "/"}
          aria-disabled={!props.isDone}
          className={`${primary} ${props.isDone ? "" : "pointer-events-none opacity-30"}`}
        >
          {props.nextLesson ? "Next lesson →" : "Finish 🎉"}
        </Link>
      ) : (
        <button onClick={props.onNext} disabled={!props.isDone} className={primary}>
          Next step →
        </button>
      )}
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-[560px] w-[280px] shrink-0 rounded-[44px] border border-white/15 bg-neutral-900 p-3 shadow-[0_30px_80px_-20px_rgba(139,92,246,0.45)]">
      <div className="absolute top-5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full overflow-hidden rounded-[34px] bg-white pt-8">{children}</div>
    </div>
  );
}
