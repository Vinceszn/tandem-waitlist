// Supabase configuration
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'https://bqfjxarerdxebhokifqn.supabase.co';
// Do NOT store secrets in source. Read from environment at build-time.
// Vercel and CRA make NEXT_PUBLIC_* env vars available at build time.
const SUPABASE_ANON_KEY = (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) || 'REPLACE_WITH_NEXT_PUBLIC_SUPABASE_ANON_KEY';

// Initialize Supabase client
const { createClient } = supabase;
const _supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export the Supabase client
window.supabase = _supabase;