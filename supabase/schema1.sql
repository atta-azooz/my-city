-- تفعيل الإضافات المطلوبة
create extension if not exists "pgcrypto";

-- 1. جدول الملفات الشخصية والصلاحيات
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz default now()
);

-- دالة للتحقق من صلاحية المدير
create or replace function public.is_admin()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. جدول التصنيفات (رئيسية وفرعية)
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  parent_id uuid references public.categories(id) on delete cascade,
  icon text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 3. جدول مناطق رأس غارب
create table public.districts (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null
);

-- 4. جدول الأنشطة التجارية
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  subcategory_id uuid references public.categories(id) on delete set null,
  district_id uuid references public.districts(id) on delete set null,
  address text,
  phone text,
  whatsapp text,
  working_hours text,
  logo_url text,
  cover_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_featured boolean not null default false,
  featured_until timestamptz,
  views_count int not null default 0,
  phone_clicks int not null default 0,
  whatsapp_clicks int not null default 0,
  owner_name text,
  owner_phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. جدول العروض والخصومات
create table public.offers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade not null,
  title text not null,
  description text,
  discount_badge text, -- مثال: "خصم 20%"
  valid_until date,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 6. جدول الإعلانات المدفوعة (البانرات)
create table public.ads (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  target_url text,
  placement text not null default 'home_top' check (placement in ('home_top', 'home_middle', 'sidebar')),
  is_active boolean default true,
  clicks_count int default 0,
  starts_at date,
  ends_at date,
  created_at timestamptz default now()
);

-- فهارس لتسريع البحث
create index idx_businesses_status on public.businesses(status);
create index idx_businesses_district on public.businesses(district_id);
create index idx_businesses_category on public.businesses(category_id);

-- 7. دوال آمنة لزيادة العدادات (دون إعطاء صلاحية تعديل الجدول للزوار)
create or replace function public.increment_business_metric(
  p_business_id uuid,
  p_metric text
)
returns void
language plpgsql
security definer
as $$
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

-- 8. تفعيل Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.districts enable row level security;
alter table public.businesses enable row level security;
alter table public.offers enable row level security;
alter table public.ads enable row level security;

-- سياسات Profiles
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

-- سياسات Categories & Districts (قراءة للجميع، تعديل للمدير فقط)
create policy "Public read categories" on public.categories for select using (true);
create policy "Admin write categories" on public.categories for all using (public.is_admin());

create policy "Public read districts" on public.districts for select using (true);
create policy "Admin write districts" on public.districts for all using (public.is_admin());

-- سياسات Businesses
create policy "Public read approved businesses" on public.businesses
  for select using (status = 'approved' or public.is_admin());

create policy "Anyone can submit pending business" on public.businesses
  for insert with check (status = 'pending' and is_featured = false);

create policy "Admin manage all businesses" on public.businesses
  for all using (public.is_admin());

-- سياسات Offers
create policy "Public read active offers" on public.offers
  for select using (is_active = true or public.is_admin());
create policy "Admin manage offers" on public.offers
  for all using (public.is_admin());

-- سياسات Ads
create policy "Public read active ads" on public.ads
  for select using (is_active = true or public.is_admin());
create policy "Admin manage ads" on public.ads
  for all using (public.is_admin());

-- بيانات أولية لمناطق رأس غارب وتصنيفات أساسية
insert into public.districts (name, slug) values
  ('حي المستعمرة', 'almustamara'),
  ('البلد القديمة', 'albalad'),
  ('منطقة الحفر', 'elhafr'),
  ('حي السلام', 'elsalam'),
  ('طريق الغردقة / الشاطئ', 'corniche'),
  ('المنطقة الصناعية', 'industrial');

insert into public.categories (name, slug, icon) values
  ('مطاعم وكافيهات', 'restaurants', 'utensils'),
  ('صحة وصيدليات', 'health', 'heart-pulse'),
  ('صيانة وحرفيون', 'maintenance', 'wrench'),
  ('تسوق ومحلات', 'shopping', 'shopping-bag'),
  ('سيارات وخدمات نقل', 'auto', 'car'),
  ('خدمات عقارية وتعليمية', 'services', 'building');