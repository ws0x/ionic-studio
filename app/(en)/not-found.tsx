import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main" tabIndex={-1}
      className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white"
    >
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#c9a46a]">404</p>
      <h1 className="mt-4 text-4xl font-bold uppercase tracking-wide sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-white/70">
        The page you are looking for does not exist or has moved.
        <br />
        <span lang="ar" dir="rtl">الصفحة التي تبحث عنها غير موجودة أو تم نقلها.</span>
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex h-12 items-center border border-white bg-white px-8 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-transparent hover:text-white"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-12 items-center border border-white/40 px-8 text-xs font-bold uppercase tracking-widest text-white transition hover:border-white"
        >
          View projects
        </Link>
      </div>
    </main>
  );
}
