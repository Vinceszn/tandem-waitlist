# Supabase Setup for Tandem Waitlist

To make the waitlist fully functional, you'll need to set up a Supabase project and database table. Here's how:

## 1. Create a Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Create a new project

## 2. Set Up the Database Table

1. In your Supabase project, go to the **Table Editor**
2. Run the SQL script from `SUPABASE_TABLE_SETUP.sql`:
   - Go to the **SQL Editor**
   - Copy and paste the contents of `SUPABASE_TABLE_SETUP.sql`
   - Click "Run" to execute the script

This will create a `waitlist` table with the following schema:
- `id` (auto-incrementing integer, primary key)
- `email` (text, unique)
- `created_at` (timestamp with timezone, default: current time)

## 3. Configure Row Level Security (RLS)

The SQL script already includes RLS policies, but you can verify them:
1. Go to **Table Editor** → **waitlist** → **Policies**
2. Ensure the following policies exist:
   - "Anyone can insert waitlist" (INSERT policy)
   - "Anyone can read waitlist count" (SELECT policy)

## 4. Get Your Supabase Credentials

1. Go to **Project Settings** → **API**
2. Copy your **Project URL** and **anon public key**

These should already be configured in `js/supabase.js`.

## 5. Test the Setup

1. Run your project locally
2. Try submitting an email through the waitlist form
3. Check that the counter updates correctly
4. Verify entries are being added to the `waitlist` table in Supabase

## Troubleshooting

If you encounter issues:

1. **CORS Errors**: 
   - Ensure your Supabase credentials are correct in `js/supabase.js`
   - Check that your Supabase project URL is accessible

2. **Database Errors**:
   - Verify the `waitlist` table exists
   - Check that RLS policies are properly configured
   - Ensure the `email` column has the UNIQUE constraint

3. **JavaScript Errors**:
   - Check browser console for any error messages
   - Verify that all required JavaScript files are loaded correctly

## Security Notes

- The current setup allows anonymous users to insert emails into the waitlist
- For production use, consider adding additional security measures
- Never expose your Supabase service role key in client-side code

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client Library](https://supabase.com/docs/guides/getting-started/tutorials/with-javascript)