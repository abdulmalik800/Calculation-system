export type InvoiceType = "sales" | "purchases";
export type InvoiceStatus = "draft" | "issued" | "paid" | "overdue";

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxPercent: number;
  /** محسوب: (quantity * unitPrice) * (1 + taxPercent/100) */
  total: number;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  type: InvoiceType;
  status: InvoiceStatus;
  customerName: string;
  notes: string;
  items: InvoiceLineItem[];
  /** إجمالي البنود قبل الضريبة */
  subtotal: number;
  /** إجمالي الضريبة */
  taxTotal: number;
  /** الإجمالي النهائي */
  total: number;
  createdAt: string;
}
