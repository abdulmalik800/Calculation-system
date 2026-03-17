"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useState } from "react";

type ReportType = "مالي" | "مخزون" | "عملاء" | "ضرائب";

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<ReportType>("مالي");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [notes, setNotes] = useState("");

  const tabs: ReportType[] = ["مالي", "مخزون", "عملاء", "ضرائب"];

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">التقارير</h1>
          <p className="text-sm text-slate-400">
            تقارير مالية وضريبية ومخزونية شاملة مع خيارات التصدير والفلترة الزمنية.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-4 flex gap-2 border-b border-slate-800 pb-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === tab
                    ? "bg-primary-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-slate-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-100">نطاق التقرير: {activeTab}</h2>
            <div className="flex flex-wrap items-end gap-3">
              <div className="space-y-1">
                <label className="text-xs text-slate-400">من تاريخ</label>
                <input
                  type="date"
                  className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-400">إلى تاريخ</label>
                <input
                  type="date"
                  className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="h-9 rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-500"
              >
                عرض التقرير
              </button>
              <button
                type="button"
                className="h-9 rounded-md border border-slate-600 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                تصدير PDF
              </button>
              <button
                type="button"
                className="h-9 rounded-md border border-slate-600 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                تصدير Excel
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400">ملاحظات (اختياري)</label>
              <textarea
                className="min-h-20 w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="أضف ملاحظاتك للتقرير..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 text-center text-slate-400">
              سيتم عرض نتائج التقرير هنا بعد ربط البيانات. النطاق: من {fromDate || "—"} إلى {toDate || "—"}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
