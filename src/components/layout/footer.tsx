import Link from "next/link";
import { Droplets, MapPin, Phone, Mail } from "lucide-react";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { ar } from "@/lib/i18n/ar";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600">
                <Droplets className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">{SITE_NAME}</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">{SITE_TAGLINE}</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-900">{ar.footer.shop}</h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li><Link href="/products" className="hover:text-sky-600">{ar.footer.allProducts}</Link></li>
              <li><Link href="/products?offers=true" className="hover:text-sky-600">{ar.footer.specialOffers}</Link></li>
              <li><Link href="/products?featured=true" className="hover:text-sky-600">{ar.nav.featured}</Link></li>
              <li><Link href="/products?type=still" className="hover:text-sky-600">ماء حال</Link></li>
              <li><Link href="/products?type=gallon" className="hover:text-sky-600">جالون</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-900">{ar.footer.deliveryAreas}</h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li>مسقط والسيب</li>
              <li>صلالة وظفار</li>
              <li>صحار وشمال الباطنة</li>
              <li>نزwa والداخلية</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-900">{ar.footer.contact}</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-sky-500" />
                {ar.footer.location}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-sky-500" />
                +968 8000 1234
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-sky-500" />
                hello@aquaoman.om
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} {SITE_NAME}. {ar.footer.copyright}
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <Link href="#" className="hover:text-sky-600">{ar.footer.privacy}</Link>
            <Link href="#" className="hover:text-sky-600">{ar.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
