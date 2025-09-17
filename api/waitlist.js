import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bqfjxarerdxebhokifqn.supabase.co';
// Read anon key from environment only. Do not fallback to a committed key.
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default async function handler(request, response) {
  if (request.method === 'POST') {
    try {
      const { email } = request.body;
      
      // Validate email
      if (!email || !email.includes('@')) {
        return response.status(400).json({ 
          success: false, 
          message: 'Please provide a valid email address' 
        });
      }
      
      // Insert email into waitlist table
      const { data, error } = await supabase
        .from('waitlist')
        .insert([{ email: email }]);
      
      if (error) {
        // Check if it's a duplicate email error
        if (error.code === '23505') { // Unique violation
          return response.status(400).json({ 
            success: false, 
            message: 'This email is already on the waitlist' 
          });
        }
        
        console.error('Supabase error:', error);
        return response.status(500).json({ 
          success: false, 
          message: 'An error occurred. Please try again.' 
        });
      }
      
      // Get updated count
      const { count, countError } = await supabase
        .from('waitlist')
        .select('*', { count: 'exact', head: true });
      
      if (countError) {
        console.error('Count error:', countError);
      }
      
      const updatedCount = count !== null ? count : 0;
      
      response.status(200).json({ 
        success: true, 
        message: 'Successfully added to waitlist!',
        count: updatedCount
      });
    } catch (error) {
      console.error('Error saving email:', error);
      response.status(500).json({ 
        success: false, 
        message: 'An error occurred. Please try again.' 
      });
    }
  } else {
    response.setHeader('Allow', ['POST']);
    response.status(405).end(`Method ${request.method} Not Allowed`);
  }
}