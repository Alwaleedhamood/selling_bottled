"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, Tag, CreditCard } from "lucide-react";
import { FEATURES } from "@/lib/constants";

const iconMap = {
  Truck,
  ShieldCheck,
  Tag,
  CreditCard,
};

const accents = [
  "from-sky-500 to-cyan-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-violet-500 to-purple-500",
];

export function FeaturesSection() {
  return (
    <section className="border-y border-slate-200 bg-gradient-to-b from-slate-50/80 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-lg hover:shadow-sky-100/40"
              >
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.5 }}
                  className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accents[i]} text-white shadow-md`}
                >
                  <Icon className="h-6 w-6" />
                </motion.div>
                <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
