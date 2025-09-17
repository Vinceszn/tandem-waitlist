-- SQL script to create the waitlist table in Supabase

-- Create the waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert into waitlist
CREATE POLICY "Anyone can insert waitlist" 
ON waitlist FOR INSERT 
TO anon 
WITH CHECK (true);

-- Create policy to allow anyone to read count of waitlist entries
CREATE POLICY "Anyone can read waitlist count" 
ON waitlist FOR SELECT 
TO anon 
USING (true);

-- Grant necessary permissions
GRANT INSERT ON TABLE waitlist TO anon;
GRANT SELECT ON TABLE waitlist TO anon;
GRANT USAGE ON SEQUENCE waitlist_id_seq TO anon;