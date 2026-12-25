'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setErr('بيانات الدخول غير صحيحة');
    else router.push('/admin');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-3xl border space-y-4">
        <h1 className="text-xl font-bold text-center">تسجيل دخول الإدارة</h1>
        {err && <p className="text-sm text-rose-600 text-center">{err}</p>}
        <input type="email" required placeholder="البريد الإلكتروني" className="w-full p-3 border rounded-xl"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" required placeholder="كلمة المرور" className="w-full p-3 border rounded-xl"
          value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full bg-blue-700 text-white font-bold py-3 rounded-xl">دخول</button>
      </form>
    </div>
  );
}