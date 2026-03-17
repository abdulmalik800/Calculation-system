"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useState } from "react";

export default function TaxPage() {
  const [vatRate, setVatRate] = useState("15");
  const [salesExcludingVat, setSalesExcludingVat] = useState("");
  const [purchasesExcludingVat, setPurchasesExcludingVat] = useState("");

  const sales = Number(salesExcludingVat) || 0;
  const purchases = Number(purchasesExcludingVat) || 0;
  const rate = Number(vatRate) || 0;
  const vatOnSales = (sales * rate) / 100;
  const vatOnPurchases = (purchases * rate) / 100;
  const netVat = vatOnSales - vatOnPurchases;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">الضرائب</h1>
          <p className="text-sm text-slate-400">
            حساب ضريبة القيمة المضافة وإعداد التقارير الضريبية الجاهزة للتقديم.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">حساب ضريبة القيمة المضافة</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-400">نسبة الضريبة %</label>
              <input
                type="number"
                min={0}
                max={100}
                step={0.5}
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                value={vatRate}
                onChange={(e) => setVatRate(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">مبيعات بدون ضريبة (ر.س)</label>
              <input
                type="number"
                min={0}
                step={0.01}
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={salesExcludingVat}
                onChange={(e) => setSalesExcludingVat(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">مشتريات بدون ضريبة (ر.س)</label>
              <input
                type="number"
                min={0}
                step={0.01}
                className="h-9 w-full rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={purchasesExcludingVat}
                onChange={(e) => setPurchasesExcludingVat(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">ملخص الضريبة</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-300">
              <span>ضريبة المبيعات ({vatRate}%)</span>
              <span>{vatOnSales.toFixed(2)} ر.س</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>ضريبة المشتريات ({vatRate}%)</span>
              <span>{vatOnPurchases.toFixed(2)} ر.س</span>
            </div>
            <div className="my-2 h-px bg-slate-700" />
            <div className="flex justify-between font-semibold text-slate-100">
              <span>صافي الضريبة المستحقة</span>
              <span className={netVat >= 0 ? "text-primary-300" : "text-emerald-400"}>
                {netVat.toFixed(2)} ر.س
              </span>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            قيم موجبة = مستحق للدائرة، قيم سالبة = مستحق لكم (استرداد).
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
