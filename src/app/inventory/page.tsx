"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useState } from "react";

type Product = { id: string; name: string; qty: number; cost: number; minQty: number };

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [cost, setCost] = useState("");
  const [minQty, setMinQty] = useState("");
  const [search, setSearch] = useState("");

  const addProduct = () => {
    if (!name.trim()) return;
    setProducts((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        qty: Number(qty) || 0,
        cost: Number(cost) || 0,
        minQty: Number(minQty) || 0,
      },
    ]);
    setName("");
    setQty("");
    setCost("");
    setMinQty("");
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const filtered = products.filter(
    (p) => !search.trim() || p.name.includes(search)
  );

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">المخزون</h1>
          <p className="text-sm text-slate-400">
            إدارة المنتجات، الحركات (وارد/صادر)، وتنبيهات انخفاض المخزون.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">إضافة منتج</h2>
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-400">اسم المنتج</label>
              <input
                className="h-9 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
                placeholder="اسم المنتج"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">الكمية</label>
              <input
                type="number"
                min={0}
                className="h-9 w-24 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">تكلفة الوحدة</label>
              <input
                type="number"
                min={0}
                step={0.01}
                className="h-9 w-28 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">حد التنبيه</label>
              <input
                type="number"
                min={0}
                className="h-9 w-24 rounded-md border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-primary-500 focus:outline-none"
                placeholder="0"
                value={minQty}
                onChange={(e) => setMinQty(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={addProduct}
              className="h-9 rounded-md bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-500"
            >
              إضافة
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-100">المنتجات</h2>
            <input
              className="max-w-xs flex-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none"
              placeholder="بحث باسم المنتج..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-right text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-xs text-slate-400">
                  <th className="px-3 py-2">المنتج</th>
                  <th className="px-3 py-2">الكمية</th>
                  <th className="px-3 py-2">التكلفة</th>
                  <th className="px-3 py-2">حد التنبيه</th>
                  <th className="px-3 py-2 w-20" />
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-3 py-6 text-center text-slate-500">
                      لا توجد منتجات. أضف منتجاً من النموذج أعلاه.
                    </td>
                  </tr>
                ) : (
                  filtered.map((p) => (
                    <tr key={p.id} className="border-b border-slate-800 text-slate-200">
                      <td className="px-3 py-2 font-medium">{p.name}</td>
                      <td className="px-3 py-2">{p.qty}</td>
                      <td className="px-3 py-2">{p.cost.toFixed(2)} ر.س</td>
                      <td className="px-3 py-2">
                        <span className={p.minQty > 0 && p.qty <= p.minQty ? "text-amber-400" : ""}>
                          {p.minQty}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => removeProduct(p.id)}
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
