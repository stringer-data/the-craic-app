import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-dvh flex flex-col px-6 py-16 max-w-lg mx-auto">
      <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-4">Story Wars</p>
      <h1 className="text-4xl font-semibold leading-tight mb-6">
        A weekly ritual for people who already love each other.
      </h1>
      <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
        One prompt every week. Short voice stories. A Monday reveal — one story at a time.
      </p>
      <div className="flex flex-col gap-3 mt-auto">
        <Link
          href="/login"
          className="rounded-xl bg-white text-black text-center font-semibold py-4 px-6"
        >
          Get started
        </Link>
        <Link
          href="/gift"
          className="rounded-xl border border-zinc-700 text-center font-medium py-4 px-6 text-zinc-200"
        >
          Give a year as a gift
        </Link>
      </div>
    </main>
  );
}
