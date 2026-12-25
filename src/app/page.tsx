import { createServerSupabase } from '@/lib/supabase/server';
import BusinessCard from '@/components/BusinessCard';
import Link from 'next/link';
import { Search, Sparkles, Tag, Megaphone } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; sub?: string; district?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createServerSupabase();

  // جلب البيانات المرجعية
  const [{ data: categories }, { data: districts }, { data: ads }, { data: offers }] =
    await Promise.all([
      supabase.from('categories').select('*').order('sort_order'),
      supabase.from('districts').select('*').order('name'),
      supabase.from('ads').select('*').eq('is_active', true).limit(3),
      supabase
        .from('offers')
        .select('*, business:businesses(name, slug)')
        .eq('is_active', true)
        .limit(4),
    ]);

  const mainCategories = (categories || []).filter((c) => !c.parent_id);
  const subCategories = (categories || []).filter(
    (c) => c.parent_id && (!params.category || c.parent_id === params.category)
  );

  // بناء استعلام الأنشطة المفلتر
  let query = supabase
    .from('businesses')
    .select(
      `*,
       category:categories!businesses_category_id_fkey(name),
       subcategory:categories!businesses_subcategory_id_fkey(name),
       district:districts(name)`
    )
    .eq('status', 'approved')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  if (params.q) {
    query = query.or(`name.ilike.%${params.q}%,description.ilike.%${params.q}%`);
  }
  if (params.category) query = query.eq('category_id', params.category);
  if (params.sub) query = query.eq('subcategory_id', params.sub);
  if (params.district) query = query.eq('district_id', params.district);

  const { data: businesses } = await query;
  const featured = (businesses || []).filter((b) => b.is_featured);

  return (
    <div>
      {/* قسم البحث الرئيسي */}
      <section className="bg-gradient-to-l from-blue-900 to-blue-700 text-white py-14 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            اكتشف كل خدمات وأنشطة مدينة رأس غارب
          </h1>
          <p className="text-blue-100 mb-8">
            مطاعم، أطباء، صيدليات، صيانة، ومحلات في جميع أحياء رأس غارب بضغطة زر
          </p>

          <form
            method="GET"
            className="bg-white text-slate-900 p-3 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-5 gap-2"
          >
            <input
              type="text"
              name="q"
              defaultValue={params.q || ''}
              placeholder="ابحث عن نشاط، مطعم، طبيب..."
              className="md:col-span-2 px-4 py-2.5 rounded-xl bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <select
              name="category"
              defaultValue={params.category || ''}
              className="px-3 py-2.5 rounded-xl bg-slate-100"
            >
              <option value="">كل التصنيفات</option>
              {mainCategories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <select
              name="district"
              defaultValue={params.district || ''}
              className="px-3 py-2.5 rounded-xl bg-slate-100"
            >
              <option value="">كل المناطق</option>
              {(districts || []).map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl px-5 py-2.5 flex items-center justify-center gap-2 transition"
            >
              <Search className="w-4 h-4" /> بحث
            </button>
          </form>

          {/* التصنيفات الفرعية السريعة */}
          {subCategories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {subCategories.map((s) => (
                <Link
                  key={s.id}
                  href={`/?sub=${s.id}`}
                  className="bg-white/15 hover:bg-white/25 text-xs px-3 py-1.5 rounded-full"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 space-y-14 mt-10">
        {/* الإعلانات المدفوعة */}
        {ads && ads.length > 0 && (
          <section>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <Megaphone className="w-4 h-4 text-amber-500" /> مساحات إعلانية ممولة
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ads.map((ad) => (
                <a
                  key={ad.id}
                  href={ad.target_url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl overflow-hidden border border-slate-200 bg-white hover:shadow-md transition"
                >
                  <img src={ad.image_url} alt={ad.title} className="w-full h-36 object-cover" />
                </a>
              ))}
            </div>
          </section>
        )}

        {/* قسم العروض والخصومات */}
        {offers && offers.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Tag className="w-6 h-6 text-rose-500" /> أحدث العروض والخصومات
              </h2>
              <Link href="/offers" className="text-blue-700 text-sm font-semibold hover:underline">
                عرض الكل
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {offers.map((offer) => (
                <Link
                  key={offer.id}
                  href={`/business/${offer.business?.slug}`}
                  className="bg-white p-4 rounded-2xl border border-rose-100 shadow-sm hover:shadow-md transition"
                >
                  {offer.discount_badge && (
                    <span className="inline-block bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                      {offer.discount_badge}
                    </span>
                  )}
                  <h3 className="font-bold text-slate-900">{offer.title}</h3>
                  <p className="text-xs text-blue-700 mt-1">{offer.business?.name}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* الأنشطة المميزة */}
        {featured.length > 0 && !params.q && (
          <section>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-5">
              <Sparkles className="w-6 h-6 text-amber-500" /> أنشطة مميزة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </div>
          </section>
        )}

        {/* كافة نتائج الدليل */}
        <section>
          <h2 className="text-2xl font-bold mb-5">
            جميع الأنشطة ({businesses?.length || 0})
          </h2>
          {businesses && businesses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {businesses.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 text-center text-slate-500 border">
              لا توجد نتائج مطابقة لبحثك حاليًا.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}