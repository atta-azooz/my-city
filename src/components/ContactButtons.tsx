'use client';
import { Phone, MessageCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface Props {
  businessId: string;
  phone?: string | null;
  whatsapp?: string | null;
  compact?: boolean;
}

export default function ContactButtons({ businessId, phone, whatsapp, compact = false }: Props) {
  const supabase = createClient();

  const trackClick = async (metric: 'phone' | 'whatsapp') => {
    await supabase.rpc('increment_business_metric', {
      p_business_id: businessId,
      p_metric: metric,
    });
  };

  const cleanWa = whatsapp?.replace(/[^0-9]/g, '');
  const waNumber = cleanWa?.startsWith('0') ? `2${cleanWa}` : cleanWa;

  return (
    <div className={`flex gap-2 ${compact ? '' : 'flex-wrap'}`}>
      {phone && (
        <a
          href={`tel:${phone}`}
          onClick={() => trackClick('phone')}
          className="flex-1 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition"
        >
          <Phone className="w-4 h-4" />
          <span>اتصال</span>
        </a>
      )}
      {waNumber && (
        <a
          href={`https://wa.me/${waNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackClick('whatsapp')}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition"
        >
          <MessageCircle className="w-4 h-4" />
          <span>واتساب</span>
        </a>
      )}
    </div>
  );
}