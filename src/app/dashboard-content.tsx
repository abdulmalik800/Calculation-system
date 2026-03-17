"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getInvoices } from "@/lib/invoice-storage";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Invoice, InvoiceStatus } from "@/types/invoice";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const STATUS_LABELS: Record<InvoiceStatus, string> = {
  draft: "مسودة",
  issued: "صادرة",
  paid: "مدفوعة",
  overdue: "متأخرة",
};

export default function DashboardContent() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    setInvoices(getInvoices());
  }, []);

  const stats = useMemo(() => {
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().slice(0, 10);

    let todaySales = 0;
    let monthSales = 0;
    let unpaidCount = 0;
    let unpaidTotal = 0;

    for (const inv of invoices) {
      if (inv.type !== "sales") continue;
      const d = inv.date;
      if (d === todayStr) todaySales += inv.total;
      if (d >= monthStart && d <= monthEnd) monthSales += inv.total;
      if (inv.status === "issued" || inv.status === "overdue") {
        unpaidCount += 1;
        unpaidTotal += inv.total;
      }
    }

    const netProfit = monthSales * 0.35; // تقدير بسيط للعرض

    return {
      todaySales,
      monthSales,
      netProfit,
      unpaidCount,
      unpaidTotal,
    };
  }, [invoices]);

  const lastInvoices = useMemo(
    () => [...invoices].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5),
    [invoices]
  );

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
              لوحة التحكم
            </h1>
            <p className="text-sm text-slate-400">
              نظرة سريعة على أداء شركتك المالي.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/invoices/new"
              className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-500"
            >
              إنشاء فاتورة مبيعات
            </Link>
            <Link
              href="/customers"
              className="rounded-md border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
            >
              إضافة عميل
            </Link>
            <Link
              href="/inventory"
              className="rounded-md border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
            >
              إضافة منتج
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs font-medium text-primary-400">مبيعات اليوم</div>
            <div className="mt-3 text-2xl font-bold text-slate-100">
              {formatCurrency(stats.todaySales)}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              من فواتير المبيعات لهذا اليوم
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs font-medium text-primary-400">مبيعات الشهر</div>
            <div className="mt-3 text-2xl font-bold text-slate-100">
              {formatCurrency(stats.monthSales)}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              إجمالي مبيعات الشهر الحالي
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs font-medium text-primary-400">الربح الصافي (تقديري)</div>
            <div className="mt-3 text-2xl font-bold text-slate-100">
              {formatCurrency(stats.netProfit)}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              محدث حتى اليوم
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-xs font-medium text-primary-400">الفواتير غير المسددة</div>
            <div className="mt-3 text-2xl font-bold text-slate-100">
              {stats.unpaidCount} فاتورة
            </div>
            <p className="mt-1 text-xs text-amber-400">
              بقيمة {formatCurrency(stats.unpaidTotal)}
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">
                المبيعات الشهرية
              </h2>
              <span className="text-xs text-slate-400">
                آخر 12 شهر
              </span>
            </div>
            <div className="flex h-64 items-center justify-center rounded-lg bg-slate-800/50 text-xs text-slate-400">
              هنا سيتم عرض الرسم البياني للمبيعات (سيُربط لاحقاً بالبيانات)
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">
                آخر الفواتير
              </h2>
              <Link href="/invoices" className="text-xs text-primary-400 hover:text-primary-300">
                عرض الكل
              </Link>
            </div>
            <div className="space-y-3 text-xs">
              {lastInvoices.length === 0 ? (
                <p className="text-slate-500">لا توجد فواتير بعد.</p>
              ) : (
                lastInvoices.map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-slate-100">
                        #{inv.number}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        عميل: {inv.customerName || "—"}
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="font-semibold text-slate-100">
                        {formatCurrency(inv.total)}
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          inv.status === "paid"
                            ? "bg-emerald-900/40 text-emerald-300"
                            : "bg-amber-900/40 text-amber-300"
                        }`}
                      >
                        {STATUS_LABELS[inv.status]}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
