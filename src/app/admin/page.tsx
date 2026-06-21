import { DollarSign, ShoppingBag, Package, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import {
  sampleOrders,
  sampleProducts,
  getSalesReport,
} from "@/lib/data/sample-data";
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

export default function AdminDashboardPage() {
  const report = getSalesReport();
  const pendingCount = sampleOrders.filter((o) => o.status === "pending").length;

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">{ar.admin.dashboard}</h1>
        <p className="mt-1 text-sm text-slate-500">{ar.admin.overview}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={ar.admin.totalRevenue}
          value={formatPrice(report.totalRevenue)}
          change="+12.5% عن الشهر الماضي"
          changeType="positive"
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatCard
          title={ar.admin.totalOrders}
          value={report.totalOrders.toString()}
          change={`${pendingCount} قيد الانتظار`}
          changeType="neutral"
          icon={<ShoppingBag className="h-5 w-5" />}
        />
        <StatCard
          title={ar.admin.products}
          value={sampleProducts.length.toString()}
          change={`4 ${ar.admin.waterTypes}`}
          changeType="neutral"
          icon={<Package className="h-5 w-5" />}
        />
        <StatCard
          title={ar.admin.avgOrder}
          value={formatPrice(report.averageOrderValue)}
          change="+8.2% عن الشهر الماضي"
          changeType="positive"
          icon={<TrendingUp className="h-5 w-5" />}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{ar.admin.recentOrders}</h2>
          <div className="mt-4 space-y-3">
            {sampleOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{order.order_number}</p>
                  <p className="text-xs text-slate-500">
                    {order.delivery_full_name} · {order.delivery_wilayat}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatPrice(order.total)}</p>
                  <Badge variant={statusColors[order.status] || "secondary"} className="mt-1">
                    {statusLabels[order.status]}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{ar.admin.topProducts}</h2>
          <div className="mt-4 space-y-3">
            {report.topProducts.map((product, i) => (
              <div
                key={product.name}
                className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-xs font-bold text-sky-600">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{product.name}</p>
                    <p className="text-xs text-slate-500">{product.quantity} مبيع</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  {formatPrice(product.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
