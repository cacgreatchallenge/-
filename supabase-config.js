// Public Supabase configuration for static GitHub Pages hosting.
// Safe to commit: the publishable key only grants access allowed by Row Level Security (RLS).
// NEVER put a service_role or sb_secret_ key in this file!

window.CAC_SUPABASE_CONFIG = {
  url: 'https://jswzwwksxbaxpkhjpyxg.supabase.co',
  publishableKey: 'sb_publishable_7l4ArqzjQc1OLZneOiIzuQ_q6pl9bd4',
  bucket: 'church-media',
  contentId: 'main'
};

window.cacGetSupabaseClient = function () {
  if (window._cacSupabaseClient) return window._cacSupabaseClient;
  const cfg = window.CAC_SUPABASE_CONFIG || {};
  if (!cfg.url || !cfg.publishableKey) return null;
  if (!window.supabase || typeof window.supabase.createClient !== 'function') return null;

  window._cacSupabaseClient = window.supabase.createClient(cfg.url, cfg.publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
  return window._cacSupabaseClient;
};

// Extract the object path inside our public church-media bucket from a Supabase public URL.
// Returns null for local files (e.g. "service1.jpg") or external URLs.
window.cacGetStoragePathFromUrl = function (src) {
  const cfg = window.CAC_SUPABASE_CONFIG || {};
  if (!src || !cfg.url || !cfg.bucket) return null;
  const prefix = `${cfg.url.replace(/\/+$/, '')}/storage/v1/object/public/${cfg.bucket}/`;
  const s = String(src).trim();
  if (!s.startsWith(prefix)) return null;
  const withoutQuery = s.slice(prefix.length).split('?')[0];
  try {
    return decodeURIComponent(withoutQuery);
  } catch (err) {
    return withoutQuery;
  }
};
