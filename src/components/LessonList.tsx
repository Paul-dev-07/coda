"use client";

import Link from "next/link";
import { lessons } from "@/lessons";
import { stepKey, useProgress } from "@/lib/progress";

export function LessonList() {
  const { progress } = useProgress();

  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {lessons.map((lesson, index) => {
        const done = lesson.steps.filter((_, i) => progress.done.includes(stepKey(lesson.slug, i))).length;
        const complete = done === lesson.steps.length;
        return (
          <li key={lesson.slug}>
            <Link
              href={`/learn/${lesson.slug}`}
              className="group block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>
                  Lesson {index + 1} · {lesson.minutes} min · {lesson.level}
                </span>
                {complete ? (
                  <span className="text-emerald-300">Completed ✓</span>
                ) : done > 0 ? (
                  <span className="text-violet-300">
                    {done}/{lesson.steps.length} steps
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 text-lg font-semibold group-hover:text-white">{lesson.title}</h3>
              <p className="mt-1 text-sm text-white/55">{lesson.summary}</p>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
