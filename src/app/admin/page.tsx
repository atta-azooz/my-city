'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import CsvImporter from '@/components/CsvImporter';

export default function AdminDashboard() {
  const supabase = createClient();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [businesses, setBusinesses] = useState<any[]>([]);

  const loadData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return router.push('/login');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      alert('غير مصرح لك بدخول لوحة الإدارة');
      return router.push('/');
    }

    setAuthorized(true);
    const { data } = await supabase
      .from('businesses')
      .select('*')
      .order('created_at', { ascending: false });
    setBusinesses(data || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = async (id: string, status: 'approved' | 'rejected') => {
    await supabase.from('businesses').update({ status }).eq('id', id);
    loadData();
  };

  const toggleFeatured = async (id: string, current: boolean) => {
    await supabase.from('businesses').update({ is_featured: !current }).eq('id', id);
    loadData();
  };

  if (!authorized) return <div className="p-10 text-center">جاري التحقق من الصلاحيات...</div>;

  const totalViews = businesses.reduce((acc, b) => acc + (b.views_count || 0), 0);
  const totalClicks = businesses.reduce(
    (acc, b) => acc + (b.phone_clicks || 0) + (b.whatsapp_clicks || 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-extrabold">لوحة إدارة دليل رأس غارب</h1>
        <button
          onClick={async () => { await supabase.auth.signOut(); router.push('/login'); }}
          className="text-sm text-rose-600 font-semibold"
        >
          تسجيل خروج
        </button>
      </div>

      {/* ملخص الإحصائيات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-slate-500">إجمالي الأنشطة</p>
          <p className="text-3xl font-extrabold">{businesses.length}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-slate-500">إجمالي المشاهدات</p>
          <p className="text-3xl font-extrabold text-blue-700">{totalViews}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-slate-500">نقرات الهاتف والواتساب</p>
          <p className="text-3xl font-extrabold text-emerald-600">{totalClicks}</p>
        </div>
      </div>

      <CsvImporter onImported={loadData} />

      {/* جدول إدارة الأنشطة */}
      <div className="bg-white rounded-2xl border overflow-x-auto">
        <table className="w-full text-sm text-right">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-3">النشاط</th>
              <th className="p-3">الحالة</th>
              <th className="p-3">الزيارات / النقرات</th>
              <th className="p-3">مميز</th>
              <th className="p-3">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {businesses.map((b) => (
              <tr key={b.id} className="border-b hover:bg-slate-50">
                <td className="p-3 font-bold">{b.name}</td>
                <td className="p-3">{b.status}</td>
                <td className="p-3">
                  {b.views_count} مشاهدة | {b.phone_clicks} اتصال | {b.whatsapp_clicks} واتساب
                </td>
                <td className="p-3">
                  <button
                    onClick={() => toggleFeatured(b.id, b.is_featured)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      b.is_featured ? 'bg-amber-100 text-amber-800' : 'bg-slate-100'
                    }`}
                  >
                    {b.is_featured ? 'مميز ★' : 'عادي'}
                  </button>
                </td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => updateStatus(b.id, 'approved')}
                    className="bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-xs"
                  >
                    اعتماد
                  </button>
                  <button
                    onClick={() => updateStatus(b.id, 'rejected')}
                    className="bg-rose-600 text-white px-2.5 py-1 rounded-lg text-xs"
                  >
                    رفض
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}