import firstComponent from "./01-first-component";
import state from "./02-state";
import type { Lesson } from "./types";

/** Lessons in the order learners should follow them. */
export const lessons: Lesson[] = [firstComponent, state];

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}
