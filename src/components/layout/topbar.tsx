"use client";

import Link from "next/link";
import { ReactNode } from "react";

export function Topbar(): ReactNode {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-4 py-3 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-500"
        >
          الرئيسية
        </Link>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-primary-400">مرحباً بك</span>
          <span className="text-sm font-semibold text-slate-100">لوحة التحكم المالية</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="inline-flex items-center rounded-full border border-slate-600 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-800">
          الإشعارات
        </button>
        <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white shadow-sm">
          AB
        </button>
      </div>
    </header>
  );
}
