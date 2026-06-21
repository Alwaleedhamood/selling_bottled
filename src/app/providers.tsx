"use client";

import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          classNames: {
            toast:
              "rounded-2xl border border-sky-100 bg-white/95 shadow-xl shadow-sky-100/50 backdrop-blur-md font-[family-name:var(--font-arabic)]",
            title: "font-semibold text-slate-900",
            description: "text-slate-500",
            actionButton: "bg-sky-600 text-white rounded-lg",
          },
        }}
        richColors
        closeButton
        expand
      />
    </>
  );
}
