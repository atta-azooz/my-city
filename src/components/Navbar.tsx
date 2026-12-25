'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, MapPin, PlusCircle, Tag, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-xl text-blue-700">
          <MapPin className="w-6 h-6 text-amber-500" />
          <span>دليل مدينتى <span className="text-slate-800">رأس غارب</span></span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className="hover:text-blue-700">الرئيسية</Link>
          <Link href="/offers" className="flex items-center gap-1 hover:text-blue-700">
            <Tag className="w-4 h-4 text-rose-500" /> العروض والخصومات
          </Link>
          <Link href="/admin" className="flex items-center gap-1 text-slate-600 hover:text-blue-700">
            <ShieldCheck className="w-4 h-4" /> الإدارة
          </Link>
          <Link
            href="/submit"
            className="bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-1.5 hover:bg-blue-800 transition"
          >
            <PlusCircle className="w-4 h-4" /> أضف نشاطك
          </Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="القائمة">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-3 font-semibold">
          <Link href="/" onClick={() => setOpen(false)}>الرئيسية</Link>
          <Link href="/offers" onClick={() => setOpen(false)}>العروض والخصومات</Link>
          <Link href="/submit" onClick={() => setOpen(false)} className="text-blue-700">أضف نشاطك مجاناً</Link>
          <Link href="/admin" onClick={() => setOpen(false)} className="text-slate-500">لوحة الإدارة</Link>
        </div>
      )}
    </header>
  );
}