"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, Droplets, Container, Sparkles } from "lucide-react";
import { BOTTLE_SIZES } from "@/lib/constants";

const quickLinks = [
  { href: "/products?type=still", label: "ماء حال", icon: Droplets, color: "from-sky-500 to-cyan-500" },
  { href: "/products?type=gallon", label: "جالون", icon: Container, color: "from-slate-600 to-slate-800" },
  { href: "/products?type=sparkling", label: "غازي", icon: Sparkles, color: "from-indigo-500 to-blue-500" },
  { href: "/products?offers=true", label: "العروض", icon: Zap, color: "from-amber-500 to-orange-500" },
];

const popularSizes = BOTTLE_SIZES.filter((s) => [500, 1500, 19000].includes(s.value));

export function QuickOrderStrip() {
  return (
    <section className="relative -mt-8 pb-4 sm:-mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card gradient-border overflow-hidden rounded-3xl p-5 shadow-lg shadow-sky-100/60 sm:p-6"
        >
          <p className="mb-4 text-center text-sm font-semibold text-sky-700">
            ⚡ طلب سريع — اختر ما يناسبك
          </p>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {quickLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${link.color} text-white`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-500">الأحجام الأكثر طلباً:</span>
            {popularSizes.map((size) => (
              <Link
                key={size.value}
                href={`/products`}
                className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
              >
                {size.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
