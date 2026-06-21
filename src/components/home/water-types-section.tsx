"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Droplets, Sparkles, FlaskConical, Container } from "lucide-react";
import { WATER_SUBTYPES } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { useRef } from "react";

const iconMap = {
  still: Droplets,
  mineral: FlaskConical,
  sparkling: Sparkles,
  gallon: Container,
};

const colors: Record<string, string> = {
  still: "from-sky-500 to-cyan-600",
  mineral: "from-teal-500 to-emerald-600",
  sparkling: "from-blue-500 to-indigo-600",
  gallon: "from-slate-500 to-slate-700",
};

function TiltCard({
  type,
  index,
}: {
  type: (typeof WATER_SUBTYPES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 20 });
  const Icon = iconMap[type.value as keyof typeof iconMap] || Droplets;

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/products?type=${type.value}`}>
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformPerspective: 800 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-sky-100/40"
        >
          <div
            className={`absolute -left-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${colors[type.value]} opacity-10 blur-2xl transition-opacity group-hover:opacity-25`}
          />
          <div
            className={`relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${
              colors[type.value] || "from-sky-500 to-cyan-600"
            } text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
          >
            <Icon className="h-7 w-7" />
          </div>
          <h3 className="relative text-xl font-bold text-slate-900">{type.label_ar}</h3>
          <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-600 transition-all group-hover:gap-2">
            {ar.common.browse}
            <ArrowRight className="rtl-flip h-4 w-4" />
          </span>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export function WaterTypesSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {ar.home.waterTypesTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-500">
            {ar.home.waterTypesDesc}
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WATER_SUBTYPES.map((type, i) => (
            <TiltCard key={type.value} type={type} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
