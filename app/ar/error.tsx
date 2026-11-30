"use client";

import Recovery from "@/app/Recovery";

export default function Error(props: { error: Error; unstable_retry: () => void }) {
  return <Recovery {...props} locale="ar" />;
}
