// Supabase configuration
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'https://bqfjxarerdxebhokifqn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxZmp4YXJlcmR4ZWJob2tpZnFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMDc3MjMsImV4cCI6MjA3MzY4MzcyM30.78kVGc4DyAM-oWAZVgpdc9t7guiMc6JcYXQZXIwOXEM';

// Initialize Supabase client
const { createClient } = supabase;
const _supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export the Supabase client
window.supabase = _supabase;