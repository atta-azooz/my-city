import { createServerSupabase } from '@/lib/supabase/server';
import Link from 'next/link';
import { Tag } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function OffersPage() {
  const supabase = await createServerSupabase();
  const { data: offers } = await supabase
    .from('offers')
    .select('*, business:businesses(name, slug, address)')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold flex items-center gap-2 mb-6">
        <Tag className="w-7 h-7 text-rose-500" /> العروض والخصومات في رأس غارب
      </h1>
      {offers && offers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <Link
              key={offer.id}
              href={`/business/${offer.business?.slug}`}
              className="bg-white p-6 rounded-2xl border border-rose-100 shadow-sm hover:shadow-md transition"
            >
              {offer.discount_badge && (
                <span className="inline-block bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                  {offer.discount_badge}
                </span>
              )}
              <h2 className="font-bold text-lg text-slate-900">{offer.title}</h2>
              <p className="text-sm text-slate-600 mt-2">{offer.description}</p>
              <p className="text-xs font-bold text-blue-700 mt-4">{offer.business?.name}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white p-10 rounded-2xl border text-center text-slate-500">
          لا توجد عروض نشطة حاليًا. يمكن لأصحاب الأنشطة أو الإدارة إضافة العروض من لوحة التحكم.
        </div>
      )}
    </div>
  );
}