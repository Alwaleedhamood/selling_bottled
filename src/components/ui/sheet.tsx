"use client";

import * as React from "react";
import { Drawer } from "vaul";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

function Sheet({ ...props }: React.ComponentProps<typeof Drawer.Root>) {
  return <Drawer.Root {...props} />;
}

function SheetTrigger({ ...props }: React.ComponentProps<typeof Drawer.Trigger>) {
  return <Drawer.Trigger {...props} />;
}

function SheetClose({ ...props }: React.ComponentProps<typeof Drawer.Close>) {
  return <Drawer.Close {...props} />;
}

function SheetPortal({ ...props }: React.ComponentProps<typeof Drawer.Portal>) {
  return <Drawer.Portal {...props} />;
}

function SheetOverlay({ className, ...props }: React.ComponentProps<typeof Drawer.Overlay>) {
  return (
    <Drawer.Overlay
      className={cn("fixed inset-0 z-50 bg-black/40 backdrop-blur-sm", className)}
      {...props}
    />
  );
}

function SheetContent({
  className,
  children,
  side = "bottom",
  ...props
}: React.ComponentProps<typeof Drawer.Content> & {
  side?: "top" | "bottom" | "left" | "right";
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <Drawer.Content
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-white shadow-2xl outline-none",
          side === "bottom" && "inset-x-0 bottom-0 mt-24 h-auto max-h-[85vh] rounded-t-3xl border-t border-slate-200",
          side === "right" && "inset-y-0 right-0 h-full w-3/4 max-w-sm border-l border-slate-200",
          side === "left" && "inset-y-0 left-0 h-full w-3/4 max-w-sm border-r border-slate-200",
          className
        )}
        {...props}
      >
        {side === "bottom" && (
          <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-slate-200" />
        )}
        {children}
        <Drawer.Close className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900">
          <X className="h-5 w-5" />
          <span className="sr-only">Close</span>
        </Drawer.Close>
      </Drawer.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col space-y-2 px-6 pt-2", className)} {...props} />;
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof Drawer.Title>) {
  return <Drawer.Title className={cn("text-lg font-semibold text-slate-900", className)} {...props} />;
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof Drawer.Description>) {
  return (
    <Drawer.Description className={cn("text-sm text-slate-500", className)} {...props} />
  );
}

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
};
