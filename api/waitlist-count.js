import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bqfjxarerdxebhokifqn.supabase.co';
// Read anon key from environment only. Do not fallback to a committed key.
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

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