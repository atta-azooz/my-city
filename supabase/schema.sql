create extension if not exists "pgcrypto";

-- 1. جدول المستخدمين والصلاحيات
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz default now()
);

create or replace function public.is_admin()
returns boolean language sql security definer as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. التصنيفات الرئيسية والفرعية
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  parent_id uuid references public.categories(id) on delete cascade,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 3. مناطق وشوارع رأس غارب
create table if not exists public.districts (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null
);

-- 4. الأنشطة التجارية (متوافقة مع ملف الـ 22 عمودًا)
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  subcategory_name text, -- التخصص الدقيق مثل: كافيه، مطعم أسماك، صيدلية
  district_id uuid references public.districts(id) on delete set null,
  address text,
  phone text,
  whatsapp text,
  facebook_url text,
  website_url text,
  working_hours text, -- تُترك فارغة إذا لم تكن منشورة
  latitude double precision,
  longitude double precision,
  source_url text,
  license text, -- مثال: ODbL 1.0 | CDLA-Permissive-2.0 | Apache-2.0
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_featured boolean not null default false,
  views_count int not null default 0,
  phone_clicks int not null default 0,
  whatsapp_clicks int not null default 0,
  owner_name text,
  owner_phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. العروض والخصومات
create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade not null,
  title text not null,
  description text,
  discount_badge text,
  valid_until date,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 6. الإعلانات المدفوعة
create table if not exists public.ads (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  target_url text,
  placement text not null default 'home_top' check (placement in ('home_top', 'home_middle', 'sidebar')),
  is_active boolean default true,
  clicks_count int default 0,
  created_at timestamptz default now()
);

-- 7. دالة الإحصائيات الآمنة
create or replace function public.increment_business_metric(p_business_id uuid, p_metric text)
returns void language plpgsql security definer as $$
begin
  if p_metric = 'view' then
    update public.businesses set views_count = views_count + 1 where id = p_business_id;
  elsif p_metric = 'phone' then
    update public.businesses set phone_clicks = phone_clicks + 1 where id = p_business_id;
  elsif p_metric = 'whatsapp' then
    update public.businesses set whatsapp_clicks = whatsapp_clicks + 1 where id = p_business_id;
  end if;
end;
$$;

-- 8. سياسات الحماية RLS
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.districts enable row level security;
alter table public.businesses enable row level security;
alter table public.offers enable row level security;
alter table public.ads enable row level security;

create policy "Read own profile" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Public read categories" on public.categories for select using (true);
create policy "Admin manage categories" on public.categories for all using (public.is_admin());
create policy "Public read districts" on public.districts for select using (true);
create policy "Admin manage districts" on public.districts for all using (public.is_admin());
create policy "Public read approved businesses" on public.businesses for select using (status = 'approved' or public.is_admin());
create policy "Public submit pending business" on public.businesses for insert with check (status = 'pending' and is_featured = false);
create policy "Admin manage businesses" on public.businesses for all using (public.is_admin());
create policy "Public read active offers" on public.offers for select using (is_active = true or public.is_admin());
create policy "Admin manage offers" on public.offers for all using (public.is_admin());
create policy "Public read active ads" on public.ads for select using (is_active = true or public.is_admin());
create policy "Admin manage ads" on public.ads for all using (public.is_admin());