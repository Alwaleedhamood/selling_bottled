"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Droplets,
  LayoutDashboard,
  Package,
  Building2,
  ShoppingBag,
  BarChart3,
  Layers,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ADMIN_NAV, SITE_NAME } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { cn } from "@/lib/utils";

const iconMap = {
  LayoutDashboard,
  Package,
  Layers,
  Building2,
  ShoppingBag,
  BarChart3,
};

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <nav className="space-y-1">
      {ADMIN_NAV.map((item) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap];
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-sky-600 text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <Icon className="h-4.5 w-4.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600">
            <Droplets className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-slate-900">{ar.admin.panel}</span>
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
          {navContent}
          <Link href="/" className="mt-4 flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600">
            <ArrowLeft className="rtl-flip h-4 w-4" />
            {ar.admin.backToStore}
          </Link>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-0 flex h-screen flex-col">
          <div className="border-b border-slate-200 px-5 py-5">
            <Link href="/admin" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600">
                <Droplets className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{SITE_NAME}</p>
                <p className="text-xs text-slate-500">{ar.admin.panel}</p>
              </div>
            </Link>
          </div>

          <div className="flex-1 px-3 py-4">{navContent}</div>

          <div className="border-t border-slate-200 px-5 py-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600"
            >
              <ArrowLeft className="rtl-flip h-4 w-4" />
              {ar.admin.backToStore}
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
