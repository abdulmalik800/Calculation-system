"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type NavItem = {
  href: string;
  label: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/invoices", label: "الفواتير" },
  { href: "/accounting", label: "المحاسبة" },
  { href: "/customers", label: "العملاء" },
  { href: "/suppliers", label: "الموردون" },
  { href: "/inventory", label: "المخزون" },
  { href: "/cash-bank", label: "الخزينة والبنك" },
  { href: "/payroll", label: "الرواتب" },
  { href: "/tax", label: "الضرائب" },
  { href: "/reports", label: "التقارير" },
];

export function Sidebar(): ReactNode {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col w-56 min-h-screen shrink-0 border-l border-slate-800 bg-slate-900/95 text-slate-100 md:w-64">
      <div className="px-4 py-5 border-b border-slate-800">
        <div className="text-lg font-semibold tracking-tight text-white">نظام المحاسبة</div>
        <div className="text-xs text-slate-400 mt-1">لوحة التحكم الرئيسية</div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "flex items-center justify-center rounded-full w-full min-h-[44px] px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-900",
                active
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-900/30"
                  : "text-slate-200 hover:bg-slate-800 hover:text-white",
              ].join(" ")}
            >
              <span className="text-center">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-4 py-3 text-[11px] text-slate-500 border-t border-slate-800">
        تجربة محاسبية متكاملة وحديثة
      </div>
    </aside>
  );
}
