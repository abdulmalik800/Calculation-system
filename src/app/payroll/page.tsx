"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useState } from "react";

type Employee = {
  id: string;
  name: string;
  baseSalary: number;
  allowances: number;
  deductions: number;
};

function netSalary(e: Employee) {
  return e.baseSalary + e.allowances - e.deductions;
}

export default function PayrollPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState("");
  const [baseSalary, setBaseSalary] = useState("");
  const [allowances, setAllowances] = useState("");
  const [deductions, setDeductions] = useState("");
  const [search, setSearch] = useState("");

  const addEmployee = () => {
    if (!name.trim()) return;
    setEmployees((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        baseSalary: Number(baseSalary) || 0,
        allowances: Number(allowances) || 0,
        deductions: Number(deductions) || 0,
      },
    ]);
    setName("");
    setBaseSalary("");
    setAllowances("");
    setDeductions("");
  };

  const removeEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  };

  const filtered = employees.filter((e) => !search.trim() || e.name.includes(search));
  const totalPayroll = filtered.reduce((s, e) => s + netSalary(e), 0);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">الرواتب</h1>
          <p className="text-sm text-slate-400">
            بيانات الموظفين، الرواتب الأساسية، البدلات، الخصومات، ومسيرات الرواتب.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">إضافة موظف</h2>
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الاسم</label>
              <input
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="اسم الموظف"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الراتب الأساسي</label>
              <input
                type="number"
                min={0}
                className="h-9 w-28 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={baseSalary}
                onChange={(e) => setBaseSalary(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">البدلات</label>
              <input
                type="number"
                min={0}
                className="h-9 w-24 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={allowances}
                onChange={(e) => setAllowances(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الخصومات</label>
              <input
                type="number"
                min={0}
                className="h-9 w-24 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={deductions}
                onChange={(e) => setDeductions(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={addEmployee}
              className="h-9 rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-500"
            >
              إضافة
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-100">مسير الرواتب</h2>
            <div className="flex items-center gap-4">
              <input
                className="max-w-xs rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="بحث بالاسم..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className="text-xs text-slate-400">
                إجمالي الرواتب: <strong className="text-slate-100">{totalPayroll.toFixed(2)} ر.س</strong>
              </span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-right text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-xs text-slate-400">
                  <th className="px-3 py-2">الاسم</th>
                  <th className="px-3 py-2">الأساسي</th>
                  <th className="px-3 py-2">البدلات</th>
                  <th className="px-3 py-2">الخصومات</th>
                  <th className="px-3 py-2">الصافي</th>
                  <th className="px-3 py-2 w-20" />
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-3 py-6 text-center text-slate-500">
                      لا يوجد موظفون. أضف موظفاً من النموذج أعلاه.
                    </td>
                  </tr>
                ) : (
                  filtered.map((e) => (
                    <tr key={e.id} className="border-b border-slate-800 text-slate-200">
                      <td className="px-3 py-2 font-medium">{e.name}</td>
                      <td className="px-3 py-2">{e.baseSalary.toFixed(2)}</td>
                      <td className="px-3 py-2">{e.allowances.toFixed(2)}</td>
                      <td className="px-3 py-2">{e.deductions.toFixed(2)}</td>
                      <td className="px-3 py-2 font-medium text-primary-300">{netSalary(e).toFixed(2)} ر.س</td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => removeEmployee(e.id)}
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
