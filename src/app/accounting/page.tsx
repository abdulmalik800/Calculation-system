"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useState } from "react";

type Account = { id: string; code: string; name: string; type: string };

export default function AccountingPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState("أصول");
  const [search, setSearch] = useState("");

  const addAccount = () => {
    if (!code.trim() || !name.trim()) return;
    setAccounts((prev) => [...prev, { id: crypto.randomUUID(), code: code.trim(), name: name.trim(), type }]);
    setCode("");
    setName("");
  };

  const removeAccount = (id: string) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id));
  };

  const filtered = accounts.filter(
    (a) => !search.trim() || a.code.includes(search) || a.name.includes(search)
  );

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">المحاسبة</h1>
          <p className="text-sm text-slate-400">
            دليل الحسابات، القيود اليومية، ميزان المراجعة، وقوائمك المالية.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">إضافة حساب جديد</h2>
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-400">رمز الحساب</label>
              <input
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="مثال: 1010"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">اسم الحساب</label>
              <input
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="اسم الحساب"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">النوع</label>
              <select
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option>أصول</option>
                <option>التزامات</option>
                <option>إيرادات</option>
                <option>مصروفات</option>
              </select>
            </div>
            <button
              type="button"
              onClick={addAccount}
              className="h-9 rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-500"
            >
              إضافة
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-100">دليل الحسابات</h2>
            <input
              className="max-w-xs flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
              placeholder="بحث برمز أو اسم الحساب..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-right text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-xs text-slate-400">
                  <th className="px-3 py-2">الرمز</th>
                  <th className="px-3 py-2">اسم الحساب</th>
                  <th className="px-3 py-2">النوع</th>
                  <th className="px-3 py-2 w-20" />
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-6 text-center text-slate-500">
                      لا توجد حسابات. أضف حسابات من النموذج أعلاه.
                    </td>
                  </tr>
                ) : (
                  filtered.map((a) => (
                    <tr key={a.id} className="border-b border-slate-800 text-slate-200">
                      <td className="px-3 py-2 font-medium">{a.code}</td>
                      <td className="px-3 py-2">{a.name}</td>
                      <td className="px-3 py-2">{a.type}</td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => removeAccount(a.id)}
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
