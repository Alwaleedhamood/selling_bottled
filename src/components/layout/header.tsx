"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Droplets,
  ShoppingCart,
  User,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/components/layout/search-bar";
import { useCartStore } from "@/store/cart-store";
import { SITE_NAME, NAV_LINKS } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());
  const prevCount = useRef(itemCount);
  const [cartBounce, setCartBounce] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (itemCount > prevCount.current) {
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 500);
      prevCount.current = itemCount;
      return () => clearTimeout(t);
    }
    prevCount.current = itemCount;
  }, [itemCount]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-200/50 backdrop-blur-xl"
          : "border-b border-transparent bg-white/80 backdrop-blur-lg"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 shadow-sm shadow-sky-200"
          >
            <Droplets className="h-5 w-5 text-white" />
          </motion.div>
          <span className="hidden text-lg font-bold tracking-tight text-slate-900 sm:block">
            {SITE_NAME}
          </span>
        </Link>

        <div className="hidden flex-1 md:block md:max-w-md lg:max-w-lg">
          <SearchBar />
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href.split("?")[0]);
            return (
              <Link key={link.href} href={link.href}>
                <motion.span
                  whileHover={{ y: -1 }}
                  className={cn(
                    "relative block rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-sky-50 text-sky-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-sky-500"
                    />
                  )}
                </motion.span>
              </Link>
            );
          })}
        </nav>

        <div className="mr-auto flex items-center gap-1 sm:gap-2">
          <Link href="/auth/login" className="hidden sm:block">
            <Button variant="ghost" size="icon" aria-label={ar.nav.account}>
              <User className="h-5 w-5" />
            </Button>
          </Link>

          <Link href="/admin" className="hidden sm:block">
            <Button variant="ghost" size="icon" aria-label={ar.nav.admin}>
              <LayoutDashboard className="h-5 w-5" />
            </Button>
          </Link>

          <Link href="/cart" className="relative">
            <Button
              variant="ghost"
              size="icon"
              aria-label={ar.nav.cart}
              className={cn(cartBounce && "animate-cart-bounce")}
            >
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -left-1 -top-1"
                  >
                    <Badge className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px]">
                      {itemCount}
                    </Badge>
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="القائمة"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-2 md:hidden">
        <SearchBar />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
              >
                {ar.nav.signIn}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
