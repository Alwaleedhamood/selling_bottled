import { StatCard } from "@/components/admin/stat-card";
import { DollarSign, ShoppingBag, TrendingUp } from "lucide-react";
import { getSalesReport } from "@/lib/data/sample-data";
import { formatPrice } from "@/lib/utils";
import { ar } from "@/lib/i18n/ar";
import type { OrderStatus } from "@/lib/types/database";

const statusLabels: Record<OrderStatus, string> = {
  pending: "قيد الانتظار",
  confirmed: "مؤكد",
  processing: "قيد المعالجة",
  out_for_delivery: "في الطريق",
  delivered: "تم التوصيل",
  cancelled: "ملغى",
};

export default function AdminReportsPage() {
  const report = getSalesReport();

  const maxRevenue = Math.max(...report.revenueByMonth.map((m) => m.revenue));
  const maxProductRevenue = report.topProducts[0]?.revenue || 1;

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">{ar.admin.salesReports}</h1>
        <p className="mt-1 text-sm text-slate-500">تحليلات ونظرة عامة على الأداء</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title={ar.admin.totalRevenue}
          value={formatPrice(report.totalRevenue)}
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatCard
          title={ar.admin.totalOrders}
          value={report.totalOrders.toString()}
          icon={<ShoppingBag className="h-5 w-5" />}
        />
        <StatCard
          title={ar.admin.avgOrder}
          value={formatPrice(report.averageOrderValue)}
          icon={<TrendingUp className="h-5 w-5" />}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{ar.admin.monthlyRevenue}</h2>
          <div className="mt-6 space-y-4">
            {report.revenueByMonth.map((month) => (
              <div key={month.month}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-slate-600">{month.month}</span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(month.revenue)} · {month.orders} {ar.admin.orders}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 transition-all"
                    style={{ width: `${(month.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{ar.admin.topProducts}</h2>
          <div className="mt-6 space-y-4">
            {report.topProducts.map((product, i) => (
              <div key={product.name}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-50 text-xs font-bold text-sky-600">
                      {i + 1}
                    </span>
                    {product.name}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(product.revenue)}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-sky-500"
                    style={{ width: `${(product.revenue / maxProductRevenue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">{ar.admin.ordersByStatus}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Object.entries(report.ordersByStatus).map(([status, count]) => (
              <div
                key={status}
                className="rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-4 text-center"
              >
                <p className="text-2xl font-bold text-slate-900">{count}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {statusLabels[status as OrderStatus] || status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
