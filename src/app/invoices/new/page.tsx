"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { addInvoice } from "@/lib/invoice-storage";
import { formatCurrency } from "@/lib/format";
import type { Invoice, InvoiceLineItem, InvoiceStatus, InvoiceType } from "@/types/invoice";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

const defaultLineItem = (): InvoiceLineItem => ({
  id: crypto.randomUUID(),
  description: "",
  quantity: 1,
  unitPrice: 0,
  taxPercent: 15,
  total: 0,
});

function calcLineTotal(qty: number, price: number, taxPct: number): number {
  return Math.round((qty * price) * (1 + taxPct / 100) * 100) / 100;
}

export default function NewInvoicePage() {
  const router = useRouter();
  const [number, setNumber] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<InvoiceType>("sales");
  const [status, setStatus] = useState<InvoiceStatus>("draft");
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<InvoiceLineItem[]>([]);

  const updateItem = useCallback((id: string, patch: Partial<InvoiceLineItem>) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const next = { ...it, ...patch };
        next.total = calcLineTotal(next.quantity, next.unitPrice, next.taxPercent);
        return next;
      })
    );
  }, []);

  const addLine = () => {
    setItems((prev) => [...prev, defaultLineItem()]);
  };

  const removeLine = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const subtotal = items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);
  const taxTotal = items.reduce((s, it) => s + (it.total - it.quantity * it.unitPrice), 0);
  const total = items.reduce((s, it) => s + it.total, 0);

  const save = (asDraft: boolean) => {
    const inv: Invoice = {
      id: crypto.randomUUID(),
      number: number || `INV-${Date.now()}`,
      date,
      type,
      status: asDraft ? "draft" : "issued",
      customerName,
      notes,
      items: items.filter((i) => i.description.trim() || i.quantity > 0 || i.unitPrice > 0),
      subtotal,
      taxTotal,
      total,
      createdAt: new Date().toISOString(),
    };
    addInvoice(inv);
    router.push("/invoices");
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
              إنشاء فاتورة جديدة
            </h1>
            <p className="text-sm text-slate-400">
              أدخل بيانات الفاتورة بالتفصيل، مع دعم البنود والضرائب.
            </p>
          </div>
          <Link
            href="/invoices"
            className="text-xs text-slate-400 hover:text-primary-400"
          >
            الرجوع لقائمة الفواتير
          </Link>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">
                رقم الفاتورة
              </label>
              <input
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="مثال: INV-2026-003"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">
                التاريخ
              </label>
              <input
                type="date"
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-xs text-slate-100 focus:border-primary-500 focus:outline-none "
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">
                النوع
              </label>
              <select
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none "
                value={type}
                onChange={(e) => setType(e.target.value as InvoiceType)}
              >
                <option value="sales">فاتورة مبيعات</option>
                <option value="purchases">فاتورة مشتريات</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">
                الحالة
              </label>
              <select
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-2 text-xs text-slate-100 focus:border-primary-500 focus:outline-none "
                value={status}
                onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
              >
                <option value="draft">مسودة</option>
                <option value="issued">صادرة</option>
                <option value="paid">مدفوعة</option>
                <option value="overdue">متأخرة</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">
                العميل / المورد
              </label>
              <input
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-xs text-slate-100 focus:border-primary-500 focus:outline-none "
                placeholder="اختر أو اكتب اسم العميل"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">
                ملاحظات
              </label>
              <input
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-xs text-slate-100 focus:border-primary-500 focus:outline-none "
                placeholder="ملاحظات تظهر في الفاتورة"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">
              بنود الفاتورة
            </h2>
            <button
              type="button"
              onClick={addLine}
              className="rounded-md border border-primary-200 bg-white px-3 py-1.5 text-xs font-medium text-primary-700 shadow-sm transition hover:bg-primary-50 "
            >
              إضافة بند
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-right text-xs">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/80 text-[11px] font-medium text-slate-400">
                  <th className="px-3 py-2">المنتج / الخدمة</th>
                  <th className="px-3 py-2 w-20">الكمية</th>
                  <th className="px-3 py-2 w-28">سعر الوحدة</th>
                  <th className="px-3 py-2 w-20">الضريبة %</th>
                  <th className="px-3 py-2 w-28">الإجمالي</th>
                  <th className="px-3 py-2 w-10" />
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr className="border-b border-dashed border-slate-800 text-[11px] text-slate-400">
                    <td className="px-3 py-4 text-center" colSpan={6}>
                      لم تتم إضافة أي بنود بعد. اضغط على &quot;إضافة بند&quot; لبدء تعبئة الفاتورة.
                    </td>
                  </tr>
                ) : (
                  items.map((it) => (
                    <tr
                      key={it.id}
                      className="border-b border-slate-800"
                    >
                      <td className="px-3 py-2">
                        <input
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1.5 text-slate-100 "
                          value={it.description}
                          onChange={(e) => updateItem(it.id, { description: e.target.value })}
                          placeholder="الوصف"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          min={0}
                          step={1}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1.5 text-slate-100 "
                          value={it.quantity || ""}
                          onChange={(e) =>
                            updateItem(it.id, { quantity: Number(e.target.value) || 0 })
                          }
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          min={0}
                          step={0.01}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1.5 text-slate-100 "
                          value={it.unitPrice || ""}
                          onChange={(e) =>
                            updateItem(it.id, { unitPrice: Number(e.target.value) || 0 })
                          }
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step={0.5}
                          className="w-full rounded border border-slate-700 bg-slate-800 px-2 py-1.5 text-slate-100 "
                          value={it.taxPercent ?? ""}
                          onChange={(e) =>
                            updateItem(it.id, { taxPercent: Number(e.target.value) || 0 })
                          }
                        />
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-100">
                        {formatCurrency(it.total)}
                      </td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => removeLine(it.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 text-xs text-slate-400">
            <p>الإجماليات تُحسب تلقائياً من البنود. الضريبة تُطبق على كل بند حسب نسبته.</p>
          </div>
          <div className="w-full max-w-xs space-y-2 rounded-xl border border-slate-100 bg-white p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">إجمالي البنود</span>
              <span className="font-semibold text-slate-100">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">ضريبة القيمة المضافة</span>
              <span className="font-semibold text-slate-100">
                {formatCurrency(taxTotal)}
              </span>
            </div>
            <div className="h-px bg-slate-700" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-100">
                الإجمالي النهائي
              </span>
              <span className="text-sm font-bold text-primary-300">
                {formatCurrency(total)}
              </span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => save(false)}
                className="flex-1 rounded-md bg-primary-600 px-3 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-primary-700"
              >
                حفظ وإصدار الفاتورة
              </button>
              <button
                type="button"
                onClick={() => save(true)}
                className="flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-100 shadow-sm transition hover:bg-slate-800"
              >
                حفظ كمسودة
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
