import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const cairo = Cairo({ subsets: ['arabic'], weight: ['400', '600', '700', '800'] });

export const metadata: Metadata = {
  title: {
    default: 'دليل مدينتى رأس غارب | دليلك الشامل للأنشطة التجارية والخدمات',
    template: '%s | دليل مدينتى رأس غارب',
  },
  description:
    'الدليل الإلكتروني الأول في مدينة رأس غارب للبحث عن المطاعم، الصيدليات، الأطباء، الصنايعية، العروض والخدمات المحلية مع أرقام الهواتف والواتساب.',
  keywords: ['رأس غارب', 'دليل رأس غارب', 'خدمات رأس غارب', 'محلات رأس غارب', 'دليل مدينتي'],
  openGraph: {
    locale: 'ar_EG',
    type: 'website',
    siteName: 'دليل مدينتى رأس غارب',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-slate-900 text-slate-300 py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm">
            <p className="font-bold text-white text-base mb-2">دليل مدينتى رأس غارب</p>
            <p>دليلك الشامل للأنشطة التجارية والخدمات المحلية في مدينة رأس غارب</p>
            <p className="text-xs text-slate-400 mt-3">
              تتضمن البيانات الأساسية سجلات مفتوحة المصدر من: Overture Maps Foundation (CDLA-Permissive-2.0)،
              و© OpenStreetMap contributors (ODbL 1.0)، وبيانات Foursquare (Apache 2.0).
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
