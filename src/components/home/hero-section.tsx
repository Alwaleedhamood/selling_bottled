"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { WaterBubbles } from "@/components/layout/water-bubbles";
import { HERO_STATS, SITE_NAME } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";

const ORBIT_ITEMS = [
  { label: "330ml", delay: 0 },
  { label: "1.5L", delay: 0.5 },
  { label: "19L", delay: 1 },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-500">
      <WaterBubbles />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggIGQ9Ik0zNiAzNGMwIDIuMjEtMS43OSAzLjUtMy41IDMuNWgtM2MtMS43MSAwLTMuNS0xLjI5LTMuNS0zLjVzMS43OS0zLjUgMy41LTMuNWgzYzEuNzEgMCAzLjUgMS4yOSAzLjUgMy41ek0zNiAxNGMwIDIuMjEtMS43OSAzLjUtMy41IDMuNWgtM2MtMS43MSAwLTMuNS0xLjI5LTMuNS0zLjVzMS43OS0zLjUgMy41LTMuNWgzYzEuNzEgMCAzLjUgMS4yOSAzLjUgMy41ek0yNCAzNGMwIDIuMjEtMS43OSAzLjUtMy41IDMuNWgtM2MtMS43MSAwLTMuNS0xLjI5LTMuNS0zLjVzMS43OS0zLjUgMy41LTMuNWgzYzEuNzEgMCAzLjUgMS4yOSAzLjUgMy41ek0yNCAxNGMwIDIuMjEtMS43OSAzLjUtMy41IDMuNWgtM2MtMS43MSAwLTMuNS0xLjI5LTMuNS0zLjVzMS43OS0zLjUgMy41LTMuNWgzYzEuNzEgMCAzLjUgMS4yOSAzLjUgMy41eiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
            >
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Truck className="h-4 w-4" />
              </motion.span>
              {ar.home.freeDeliveryBanner}
            </motion.div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {ar.home.heroTitle1}
              <motion.span
                className="mt-1 block bg-gradient-to-l from-cyan-100 to-white bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                {ar.home.heroTitle2}
              </motion.span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-sky-100">
              {ar.home.heroDesc}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link href="/products">
                  <Button
                    size="lg"
                    className="animate-pulse-glow bg-white text-sky-700 shadow-lg shadow-sky-900/20 hover:bg-sky-50"
                  >
                    {ar.home.shopNow}
                    <ArrowRight className="rtl-flip h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link href="/products?offers=true">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
                  >
                    {ar.home.viewOffers}
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden lg:block"
          >
            <div className="relative mx-auto aspect-square max-w-md">
              <motion.div
                className="absolute inset-0 rounded-full bg-white/10 blur-3xl"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />

              <div className="relative flex h-full items-center justify-center">
                {ORBIT_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="absolute rounded-2xl bg-white/90 px-3 py-2 text-xs font-bold text-sky-700 shadow-lg backdrop-blur"
                    style={{
                      top: i === 0 ? "8%" : i === 1 ? "70%" : "20%",
                      right: i === 0 ? "5%" : i === 1 ? "10%" : "75%",
                    }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.5 + i * 0.5,
                      ease: "easeInOut",
                      delay: item.delay,
                    }}
                  >
                    {item.label}
                  </motion.div>
                ))}

                <motion.div
                  whileHover={{ scale: 1.04, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex h-64 w-64 flex-col items-center justify-center rounded-3xl bg-white/95 p-8 shadow-2xl backdrop-blur"
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100"
                  >
                    <Droplets className="h-10 w-10 text-sky-600" />
                  </motion.div>
                  <span className="text-2xl font-bold text-slate-900">{SITE_NAME}</span>
                  <span className="mt-2 text-center text-sm text-slate-500">
                    ماء حال · معدني · غازي · جالون
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-16 lg:gap-4">
          {HERO_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.18)" }}
              className="cursor-default rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-center backdrop-blur-sm transition-colors sm:px-6 sm:py-5"
            >
              <AnimatedCounter
                value={stat.value}
                className="block text-2xl font-bold text-white sm:text-3xl"
              />
              <p className="mt-1 text-xs text-sky-100 sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60V30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
