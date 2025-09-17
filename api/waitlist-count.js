import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bqfjxarerdxebhokifqn.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxZmp4YXJlcmR4ZWJob2tpZnFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMDc3MjMsImV4cCI6MjA3MzY4MzcyM30.78kVGc4DyAM-oWAZVgpdc9t7guiMc6JcYXQZXIwOXEM';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default async function handler(request, response) {
  if (request.method === 'GET') {
    try {
      // Get count of waitlist entries
      const { count, error } = await supabase
        .from('waitlist')
        .select('*', { count: 'exact', head: true });
      
      if (error) {
        console.error('Supabase error:', error);
        return response.status(500).json({ 
          success: false, 
          message: 'An error occurred. Please try again.' 
        });
      }
      
      const displayCount = count !== null ? count : 1247;
      
      response.status(200).json({ count: displayCount });
    } catch (error) {
      console.error('Error fetching count:', error);
      response.status(500).json({ 
        success: false, 
        message: 'An error occurred. Please try again.' 
      });
    }
  } else {
    response.setHeader('Allow', ['GET']);
    response.status(405).end(`Method ${request.method} Not Allowed`);
  }
}