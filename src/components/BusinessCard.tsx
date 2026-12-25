import Link from 'next/link';
import { MapPin, Star, Eye } from 'lucide-react';
import ContactButtons from './ContactButtons';

export default function BusinessCard({ business }: { business: any }) {
  return (
    <div
      className={`bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col ${
        business.is_featured ? 'border-amber-400 ring-1 ring-amber-200' : 'border-slate-200'
      }`}
    >
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            {business.is_featured && (
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> نشاط مميز
              </span>
            )}
            <Link href={`/business/${business.slug}`}>
              <h3 className="font-bold text-lg text-slate-900 hover:text-blue-700">
                {business.name}
              </h3>
            </Link>
            <p className="text-xs text-blue-700 font-semibold mt-0.5">
              {business.category?.name}
              {business.subcategory?.name ? ` • ${business.subcategory.name}` : ''}
            </p>
          </div>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> {business.views_count}
          </span>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-4">{business.description}</p>

        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            {business.district?.name || 'رأس غارب'}
            {business.address ? ` - ${business.address}` : ''}
          </span>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 border-t border-slate-100">
        <ContactButtons
          businessId={business.id}
          phone={business.phone}
          whatsapp={business.whatsapp}
          compact
        />
      </div>
    </div>
  );
}