import Link from "next/link";
import { LessonList } from "@/components/LessonList";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-24">
      <nav className="flex items-center justify-between py-6">
        <span className="text-xl font-semibold tracking-tight">
          <span className="text-gradient">coda</span>
        </span>
        <a
          href="https://github.com/Paul-dev-07/coda"
          className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/70 transition hover:border-white/40 hover:text-white"
        >
          Contribute on GitHub
        </a>
      </nav>

      <section className="pt-16 pb-20 text-center">
        <p className="mx-auto w-fit rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
          Free · Open source · No account needed
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
          Learn <span className="text-gradient">React Native</span> by building, not reading.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
          Write real code in your browser and watch it come alive on a phone, instantly. Short
          steps, live feedback, zero setup.
        </p>
        <Link
          href="/learn/first-component"
          className="mt-10 inline-block rounded-full bg-white px-7 py-3 font-semibold text-black shadow-[0_10px_40px_-10px_rgba(167,139,250,0.8)] transition hover:scale-[1.03]"
        >
          Start the first lesson →
        </Link>
      </section>

      <section>
        <h2 className="mb-5 text-sm font-medium tracking-widest text-white/40 uppercase">Lessons</h2>
        <LessonList />
      </section>
    </main>
  );
}
