'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function SubmitBusinessPage() {
  const supabase = createClient();
  const [categories, setCategories] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '',
    description: '',
    category_id: '',
    district_id: '',
    address: '',
    phone: '',
    whatsapp: '',
    working_hours: '',
    owner_name: '',
    owner_phone: '',
  });

  useEffect(() => {
    supabase.from('categories').select('*').is('parent_id', null).then(({ data }) => setCategories(data || []));
    supabase.from('districts').select('*').then(({ data }) => setDistricts(data || []));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const slug = `${form.name.trim().replace(/\s+/g, '-')}-${Date.now().toString().slice(-5)}`;
    const { error } = await supabase.from('businesses').insert({
      ...form,
      slug,
      status: 'pending',
    });
    setLoading(false);
    if (!error) setDone(true);
    else alert('حدث خطأ أثناء الإرسال: ' + error.message);
  };

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl">
          <h1 className="text-2xl font-bold text-emerald-900 mb-2">تم استلام طلبك بنجاح!</h1>
          <p className="text-emerald-700">سيتم مراجعة بيانات نشاطك ونشرها في الدليل قريبًا.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-extrabold mb-6">أضف نشاطك التجاري في دليل رأس غارب</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border space-y-4">
        <input required placeholder="اسم النشاط التجاري *" className="w-full p-3 border rounded-xl"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea required placeholder="وصف الخدمات المقدمة *" rows={3} className="w-full p-3 border rounded-xl"
          value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select required className="p-3 border rounded-xl" value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
            <option value="">اختر التصنيف *</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select required className="p-3 border rounded-xl" value={form.district_id}
            onChange={(e) => setForm({ ...form, district_id: e.target.value })}>
            <option value="">اختر المنطقة *</option>
            {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>

        <input placeholder="العنوان التفصيلي" className="w-full p-3 border rounded-xl"
          value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input required placeholder="رقم الهاتف *" className="p-3 border rounded-xl"
            value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="رقم الواتساب" className="p-3 border rounded-xl"
            value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
        </div>

        <input placeholder="مواعيد العمل (مثال: 9 ص - 11 م)" className="w-full p-3 border rounded-xl"
          value={form.working_hours} onChange={(e) => setForm({ ...form, working_hours: e.target.value })} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t">
          <input placeholder="اسم مقدم الطلب" className="p-3 border rounded-xl"
            value={form.owner_name} onChange={(e) => setForm({ ...form, owner_name: e.target.value })} />
          <input placeholder="هاتف التواصل الإداري" className="p-3 border rounded-xl"
            value={form.owner_phone} onChange={(e) => setForm({ ...form, owner_phone: e.target.value })} />
        </div>

        <button disabled={loading} className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl">
          {loading ? 'جاري الإرسال...' : 'إرسال للمراجعة'}
        </button>
      </form>
    </div>
  );
}