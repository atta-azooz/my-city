import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createServerSupabase } from '@/lib/supabase/server';
import ContactButtons from '@/components/ContactButtons';
import { MapPin, Clock, Eye, Tag } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createServerSupabase();
  const { data: b } = await supabase
    .from('businesses')
    .select('name, description, address')
    .eq('slug', slug)
    .eq('status', 'approved')
    .single();

  if (!b) return { title: 'نشاط غير موجود' };
  return {
    title: `${b.name} - رأس غارب`,
    description: b.description || `${b.name} في مدينة رأس غارب - ${b.address || ''}`,
  };
}

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createServerSupabase();

  const { data: business } = await supabase
    .from('businesses')
    .select(
      `*,
       category:categories!businesses_category_id_fkey(name),
       subcategory:categories!businesses_subcategory_id_fkey(name),
       district:districts(name),
       offers(*)`
    )
    .eq('slug', slug)
    .eq('status', 'approved')
    .single();

  if (!business) notFound();

  await supabase.rpc('increment_business_metric', {
    p_business_id: business.id,
    p_metric: 'view',
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: business.description,
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'رأس غارب',
      addressRegion: 'البحر الأحمر',
      addressCountry: 'EG',
      streetAddress: business.address || business.district?.name,
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-sm font-semibold text-blue-700">
              {business.category?.name}
              {business.subcategory?.name ? ` / ${business.subcategory.name}` : ''}
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-1">{business.name}</h1>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            <Eye className="w-4 h-4" />
            <span>{business.views_count + 1} مشاهدة</span>
          </div>
        </div>

        <p className="text-slate-700 leading-relaxed mb-6">{business.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl mb-6 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-700 shrink-0" />
            <span>
              <strong>المنطقة والعنوان:</strong> {business.district?.name}{' '}
              {business.address ? `- ${business.address}` : ''}
            </span>
          </div>
          {business.working_hours && (
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-700 shrink-0" />
              <span><strong>مواعيد العمل:</strong> {business.working_hours}</span>
            </div>
          )}
        </div>

        <ContactButtons
          businessId={business.id}
          phone={business.phone}
          whatsapp={business.whatsapp}
        />

        {/* الجزء المدمج من الملف الأول */}
        <div className="flex flex-wrap gap-3 mt-4">
          {business.latitude && business.longitude && (
            <a
              href={`https://www.google.com/maps?q=${business.latitude},${business.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
            >
              📍 الموقع على الخريطة
            </a>
          )}
          {business.facebook_url && (
            <a
              href={business.facebook_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-sm font-semibold"
            >
              صفحة فيسبوك
            </a>
          )}
          {business.website_url && (
            <a
              href={business.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
            >
              الموقع الإلكتروني
            </a>
          )}
        </div>

        {(business.license || business.source_url) && (
          <div className="mt-6 pt-4 border-t text-xs text-slate-400 flex flex-wrap justify-between gap-2">
            <span>الترخيص: {business.license || 'بيانات عامة مفتوحة'}</span>
            {business.source_url && (
              <a
                href={business.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                رابط المصدر الموثق
              </a>
            )}
          </div>
        )}

        {business.offers && business.offers.length > 0 && (
          <div className="mt-8 pt-6 border-t">
            <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
              <Tag className="w-5 h-5 text-rose-500" /> العروض المتاحة
            </h2>
            <div className="space-y-3">
              {business.offers
                .filter((o: any) => o.is_active)
                .map((offer: any) => (
                  <div key={offer.id} className="bg-rose-50 border border-rose-200 p-4 rounded-xl">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-rose-900">{offer.title}</h3>
                      {offer.discount_badge && (
                        <span className="bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          {offer.discount_badge}
                        </span>
                      )}
                    </div>
                    {offer.description && (
                      <p className="text-sm text-rose-800 mt-1">{offer.description}</p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```[cite: 5, 6]

### خطوات التنفيذ السريعة في `D:\ras-gharib`
1. احفظ الكود أعلاه في `src/app/business/[slug]/page.tsx` واحذف `page1.tsx` و`page.txt` من نفس المجلد.
2. ارفع التحديث إلى `atta-azooz/my-city` عبر CMD:
   ```cmd
   git add -A && git commit -m "Merge business detail page and clean drafts" && git push
