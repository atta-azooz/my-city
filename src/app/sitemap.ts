import { MetadataRoute } from 'next';
import { createServerSupabase } from '@/lib/supabase/server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const supabase = await createServerSupabase();

  const { data: businesses } = await supabase
    .from('businesses')
    .select('slug, updated_at')
    .eq('status', 'approved');

  const businessUrls = (businesses || []).map((b) => ({
    url: `${baseUrl}/business/${b.slug}`,
    lastModified: new Date(b.updated_at),
  }));

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/offers`, lastModified: new Date() },
    { url: `${baseUrl}/submit`, lastModified: new Date() },
    ...businessUrls,
  ];
}