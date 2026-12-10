"use client";

import { Loader2 } from "lucide-react";

export default function GlobalSkeletonLoader() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper/90"
      dir="rtl"
    >
      <div className="ticket flex w-full max-w-sm flex-col items-center justify-center p-8">
        <Loader2 className="mb-5 h-10 w-10 animate-spin text-brand-700" />
        <h2 className="font-display text-lg font-bold text-ink-900">
          جاري التحميل...
        </h2>
        <p className="mt-2 text-center text-sm text-ink-500">
          يرجى الانتظار بينما نجهّز بيانات لوحة التحكم.
        </p>
      </div>
    </div>
  );
}
