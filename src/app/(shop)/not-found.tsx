import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ar } from "@/lib/i18n/ar";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-6xl font-bold text-sky-200">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">{ar.notFound.title}</h1>
      <p className="mt-2 text-slate-500">{ar.notFound.desc}</p>
      <Link href="/" className="mt-8">
        <Button size="lg">{ar.notFound.backHome}</Button>
      </Link>
    </div>
  );
}
