'use client';
import Papa from 'papaparse';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Upload } from 'lucide-react';

export default function CsvImporter({ onImported }: { onImported: () => void }) {
  const supabase = createClient();
  const [msg, setMsg] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      encoding: 'UTF-8',
      complete: async (results) => {
        const rows = (results.data as any[]).map((r, i) => ({
          name: r.name,
          slug: `${(r.name || 'item').trim().replace(/\s+/g, '-')}-${Date.now()}-${i}`,
          description: r.description || '',
          address: r.address || '',
          phone: r.phone || '',
          whatsapp: r.whatsapp || r.phone || '',
          working_hours: r.working_hours || '',
          status: 'approved',
        }));

        const { error } = await supabase.from('businesses').insert(rows);
        if (error) setMsg('خطأ في الاستيراد: ' + error.message);
        else {
          setMsg(`تم استيراد ${rows.length} نشاط بنجاح.`);
          onImported();
        }
      },
    });
  };

  return (
    <div className="bg-white p-5 rounded-2xl border">
      <label className="flex items-center gap-2 font-bold mb-2 cursor-pointer text-blue-700">
        <Upload className="w-5 h-5" />
        <span>استيراد أنشطة من ملف CSV (UTF-8)</span>
        <input type="file" accept=".csv" onChange={handleFile} className="hidden" />
      </label>
      <p className="text-xs text-slate-500">الأعمدة المدعومة: name, description, address, phone, whatsapp, working_hours</p>
      {msg && <p className="text-sm text-emerald-700 mt-2 font-semibold">{msg}</p>}
    </div>
  );
}