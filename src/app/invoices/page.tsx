"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getInvoices } from "@/lib/invoice-storage";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Invoice, InvoiceStatus, InvoiceType } from "@/types/invoice";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const TYPE_LABELS: Record<InvoiceType, string> = {
  sales: "مبيعات",
  purchases: "مشتريات",
};

const STATUS_LABELS: Record<InvoiceStatus, string> = {
  draft: "مسودة",
  issued: "صادرة",
  paid: "مدفوعة",
  overdue: "متأخرة",
};

const STATUS_CLASS: Record<InvoiceStatus, string> = {
  draft: "bg-slate-700 text-slate-200",
  issued: "bg-blue-900/40 text-blue-300",
  paid: "bg-emerald-900/40 text-emerald-300",
  overdue: "bg-amber-900/40 text-amber-300",
};

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [typeFilter, setTypeFilter] = useState<InvoiceType | "all">("all");
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setInvoices(getInvoices());
  }, []);

  const filtered = useMemo(() => {
    let list = [...invoices];
    if (typeFilter !== "all") list = list.filter((i) => i.type === typeFilter);
    if (statusFilter !== "all") list = list.filter((i) => i.status === statusFilter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.number.toLowerCase().includes(q) ||
          i.customerName.toLowerCase().includes(q)
      );
    }
    return list;
  }, [invoices, typeFilter, statusFilter, search]);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
              الفواتير
            </h1>
            <p className="text-sm text-slate-400">
              إدارة فواتير المبيعات والمشتريات في مكان واحد.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/invoices/new"
              className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-700"
            >
              إنشاء فاتورة جديدة
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-2">
              <select
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as InvoiceType | "all")}
              >
                <option value="all">كل الأنواع</option>
                <option value="sales">مبيعات</option>
                <option value="purchases">مشتريات</option>
              </select>
              <select
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as InvoiceStatus | "all")}
              >
                <option value="all">كل الحالات</option>
                <option value="draft">مسودة</option>
                <option value="issued">صادرة</option>
                <option value="paid">مدفوعة</option>
                <option value="overdue">متأخرة</option>
              </select>
            </div>
            <input
              className="h-9 w-full max-w-xs rounded-md border border-slate-700 bg-slate-800 px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
              placeholder="بحث برقم الفاتورة أو اسم العميل..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-right text-xs">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/80 text-[11px] font-medium text-slate-400">
                  <th className="px-3 py-2">رقم الفاتورة</th>
                  <th className="px-3 py-2">التاريخ</th>
                  <th className="px-3 py-2">العميل / المورد</th>
                  <th className="px-3 py-2">النوع</th>
                  <th className="px-3 py-2">القيمة</th>
                  <th className="px-3 py-2">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-8 text-center text-slate-500">
                      لا توجد فواتير. أنشئ فاتورة جديدة من الزر أعلاه.
                    </td>
                  </tr>
                ) : (
                  filtered.map((inv) => (
                    <tr
                      key={inv.id}
                      className="border-b border-slate-800 text-[11px] text-slate-200 hover:bg-slate-800/60"
                    >
                      <td className="px-3 py-2 font-medium text-primary-300">
                        {inv.number}
                      </td>
                      <td className="px-3 py-2">{formatDate(inv.date)}</td>
                      <td className="px-3 py-2">{inv.customerName || "—"}</td>
                      <td className="px-3 py-2">{TYPE_LABELS[inv.type]}</td>
                      <td className="px-3 py-2">{formatCurrency(inv.total)}</td>
                      <td className="px-3 py-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${STATUS_CLASS[inv.status]}`}
                        >
                          {STATUS_LABELS[inv.status]}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
