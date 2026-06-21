"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Droplets, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { ar } from "@/lib/i18n/ar";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    if (isSupabaseConfigured()) {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, phone },
        },
      });
      if (error) {
        toast.error(error.message);
        setLoading(false);
        return;
      }
      toast.success(`${ar.auth.accountCreated} تحقق من بريدك الإلكتروني.`);
      router.push("/auth/login");
    } else {
      await new Promise((r) => setTimeout(r, 1000));
      toast.success(`${ar.auth.accountCreated} (تجريبي)`);
      router.push("/auth/login");
    }

    setLoading(false);
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600">
            <Droplets className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{ar.auth.registerTitle}</h1>
          <p className="mt-2 text-sm text-slate-500">{ar.auth.registerDesc}</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <Label htmlFor="fullName">{ar.auth.fullName}</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="أحمد البلوشي"
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="email">{ar.auth.email}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">{ar.checkout.phone}</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+968 9123 4567"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="password">{ar.auth.password}</Label>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8 أحرف على الأقل"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? ar.auth.creating : ar.auth.createAccount}
          </Button>

          <p className="mt-4 text-center text-sm text-slate-500">
            {ar.auth.hasAccount}{" "}
            <Link href="/auth/login" className="font-medium text-sky-600 hover:text-sky-700">
              {ar.auth.signIn}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
