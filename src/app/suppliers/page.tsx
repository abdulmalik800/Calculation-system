"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useState } from "react";

type Supplier = { id: string; name: string; phone: string; balance: number };

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [balance, setBalance] = useState("");
  const [search, setSearch] = useState("");

  const addSupplier = () => {
    if (!name.trim()) return;
    setSuppliers((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        phone: phone.trim(),
        balance: Number(balance) || 0,
      },
    ]);
    setName("");
    setPhone("");
    setBalance("");
  };

  const removeSupplier = (id: string) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  };

  const filtered = suppliers.filter(
    (s) => !search.trim() || s.name.includes(search) || s.phone.includes(search)
  );

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">الموردون</h1>
          <p className="text-sm text-slate-400">إدارة بطاقات الموردين، الأرصدة، وسجل المعاملات.</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">إضافة مورد</h2>
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الاسم</label>
              <input
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="اسم المورد"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الهاتف</label>
              <input
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="05xxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الرصيد الافتتاحي</label>
              <input
                type="number"
                className="h-9 w-28 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={addSupplier}
              className="h-9 rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-500"
            >
              إضافة
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-100">قائمة الموردين</h2>
            <input
              className="max-w-xs flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
              placeholder="بحث بالاسم أو الهاتف..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-right text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-xs text-slate-400">
                  <th className="px-3 py-2">الاسم</th>
                  <th className="px-3 py-2">الهاتف</th>
                  <th className="px-3 py-2">الرصيد</th>
                  <th className="px-3 py-2 w-20" />
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-6 text-center text-slate-500">
                      لا يوجد موردون. أضف مورداً من النموذج أعلاه.
                    </td>
                  </tr>
                ) : (
                  filtered.map((s) => (
                    <tr key={s.id} className="border-b border-slate-800 text-slate-200">
                      <td className="px-3 py-2 font-medium">{s.name}</td>
                      <td className="px-3 py-2">{s.phone || "—"}</td>
                      <td className="px-3 py-2">{s.balance.toFixed(2)} ر.س</td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => removeSupplier(s.id)}
                          className="text-xs text-red-400 hover:text-red-300"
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
      </div>
    </DashboardShell>
  );
}
