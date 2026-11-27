import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonPlayer } from "@/components/LessonPlayer";
import { getLesson, lessons } from "@/lessons";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return { title: lesson ? `${lesson.title} · coda` : "coda" };
}

export default function LessonPage({ params }: PageProps<"/learn/[slug]">) {
  return (
    <Suspense
      fallback={<div className="grid h-dvh place-items-center text-sm text-white/40">Loading lesson…</div>}
    >
      <Lesson params={params} />
    </Suspense>
  );
}

async function Lesson({ params }: { params: PageProps<"/learn/[slug]">["params"] }) {
  const { slug } = await params;
  if (!getLesson(slug)) notFound();
  return <LessonPlayer slug={slug} />;
}
