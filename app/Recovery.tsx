"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore, useTransition } from "react";
import { localizedPath, type Locale } from "@/lib/locales";
import { titleCaseEnglish } from "@/lib/title-case";

function subscribe(listener: () => void) {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
}

const isOnline = () => navigator.onLine;
const serverSnapshot = () => true;

export default function Recovery({ error, unstable_retry, locale }: { error: Error; unstable_retry: () => void; locale: Locale }) {
  const online = useSyncExternalStore(subscribe, isOnline, serverSnapshot);
  const [pending, startTransition] = useTransition();
  const arabic = locale === "ar";
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main id="main" tabIndex={-1} className="flex min-h-svh flex-col items-center justify-center gap-5 bg-ink px-5 text-center text-paper">
      <h1 className="text-4xl font-bold">{arabic ? "تعذّر فتح الصفحة" : titleCaseEnglish("This page couldn’t load")}</h1>
      <p role="status" className="text-silver">
        {online ? (arabic ? "يمكنك إعادة المحاولة." : titleCaseEnglish("Try loading it again.")) :
          (arabic ? "تحقّق من اتصالك بالإنترنت ثم أعد المحاولة." : titleCaseEnglish("Reconnect to the internet, then try again."))}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-ghost disabled:opacity-50" disabled={!online || pending} onClick={() => startTransition(unstable_retry)}>
          {pending ? (arabic ? "جارٍ التحميل…" : titleCaseEnglish("Loading…")) : (arabic ? "أعد المحاولة" : titleCaseEnglish("Try again"))}
        </button>
        <Link className="btn-ghost" href={localizedPath("/", locale)}>{arabic ? "الصفحة الرئيسية" : titleCaseEnglish("Back to home")}</Link>
      </div>
    </main>
  );
}
