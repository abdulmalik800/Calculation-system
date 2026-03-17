import type { Invoice } from "@/types/invoice";

const STORAGE_KEY = "accounting-invoices";

function getStored(): Invoice[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Invoice[];
  } catch {
    return [];
  }
}

export function getInvoices(): Invoice[] {
  return getStored();
}

export function setInvoices(invoices: Invoice[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
  } catch {
    // ignore
  }
}

export function addInvoice(invoice: Invoice): void {
  const list = getStored();
  list.unshift(invoice);
  setInvoices(list);
}

export function updateInvoice(id: string, updated: Invoice): void {
  const list = getStored().map((inv) => (inv.id === id ? updated : inv));
  setInvoices(list);
}

export function deleteInvoice(id: string): void {
  setInvoices(getStored().filter((inv) => inv.id !== id));
}
