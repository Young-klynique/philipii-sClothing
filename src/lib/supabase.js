import { createClient } from '@supabase/supabase-js';

// Retrieve Supabase credentials from environment or localStorage override
const getSupabaseCredentials = () => {
  const url = import.meta.env.VITE_SUPABASE_URL || localStorage.getItem('philipii_supabase_url') || '';
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY || localStorage.getItem('philipii_supabase_key') || '';
  return { url, key };
};

const { url: supabaseUrl, key: supabaseKey } = getSupabaseCredentials();

export const isSupabaseConfigured = () => {
  const { url, key } = getSupabaseCredentials();
  return Boolean(url && key && url.includes('supabase.co'));
};

export const getSupabaseClient = () => {
  const { url, key } = getSupabaseCredentials();
  if (url && key) {
    return createClient(url, key);
  }
  return null;
};

export const saveSupabaseCredentials = (url, key) => {
  if (url) localStorage.setItem('philipii_supabase_url', url.trim());
  if (key) localStorage.setItem('philipii_supabase_key', key.trim());
};

export const clearSupabaseCredentials = () => {
  localStorage.removeItem('philipii_supabase_url');
  localStorage.removeItem('philipii_supabase_key');
};
