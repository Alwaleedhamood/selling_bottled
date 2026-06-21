"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sampleOrders } from "@/lib/data/sample-data";
import { formatPrice } from "@/lib/utils";
import { ar } from "@/lib/i18n/ar";
import type { OrderStatus } from "@/lib/types/database";

const statusColors: Record<string, "default" | "secondary" | "warning" | "success" | "destructive"> = {
  pending: "warning",
  confirmed: "default",
  processing: "default",
  out_for_delivery: "secondary",
  delivered: "success",
  cancelled: "destructive",
};

const statusLabels: Record<OrderStatus, string> = {
  pending: "قيد الانتظار",
  confirmed: "مؤكد",
  processing: "قيد المعالجة",
  out_for_delivery: "في الطريق",
  delivered: "تم التوصيل",
  cancelled: "ملغى",
};

const allStatuses: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(sampleOrders);

  function updateStatus(orderId: string, status: OrderStatus) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    toast.success(ar.admin.orderUpdated);
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{ar.admin.orders}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {orders.length} {ar.admin.ordersTotal}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.orders}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.customer}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.location}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.cart.total}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.status}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">{ar.admin.date}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-900">{order.order_number}</td>
                  <td className="px-4 py-3">
                    <p className="text-slate-900">{order.delivery_full_name}</p>
                    <p className="text-xs text-slate-500">{order.delivery_phone}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {order.delivery_area}, {order.delivery_wilayat}
                  </td>
                  <td className="px-4 py-3 font-medium">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3">
                    <Select
                      value={order.status}
                      onValueChange={(v) => updateStatus(order.id, v as OrderStatus)}
                    >
                      <SelectTrigger className="h-8 w-40">
                        <Badge variant={statusColors[order.status]}>
                          {statusLabels[order.status]}
                        </Badge>
                      </SelectTrigger>
                      <SelectContent>
                        {allStatuses.map((s) => (
                          <SelectItem key={s} value={s}>
                            {statusLabels[s]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(order.created_at).toLocaleDateString("ar-OM", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
