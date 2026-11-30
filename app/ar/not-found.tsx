import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="flex min-h-svh flex-col items-center justify-center gap-5 bg-ink px-5 text-center text-paper">
      <p className="text-sm text-silver">404</p>
      <h1 className="text-4xl font-bold">الصفحة غير موجودة</h1>
      <p className="text-silver">ربما تم نقل الصفحة أو تغيير رابطها.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link className="btn-ghost" href="/ar">الصفحة الرئيسية</Link>
        <Link className="btn-ghost" href="/ar/projects">تصفّح المشاريع</Link>
      </div>
    </main>
  );
}
