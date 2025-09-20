-- Create blogs table if it doesn't exist
CREATE TABLE IF NOT EXISTS blogs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  imageUrl TEXT,
  userId TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create storage bucket for blog images if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('blogs', 'blogs', true)
ON CONFLICT (id) DO NOTHING;

-- Set up RLS (Row Level Security) policies
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Policy to allow users to read all blogs
CREATE POLICY "Allow public read access" ON blogs
  FOR SELECT USING (true);

-- Policy to allow users to insert their own blogs
CREATE POLICY "Allow users to insert their own blogs" ON blogs
  FOR INSERT WITH CHECK (auth.uid()::text = userId);

-- Policy to allow users to update their own blogs
CREATE POLICY "Allow users to update their own blogs" ON blogs
  FOR UPDATE USING (auth.uid()::text = userId);

-- Policy to allow users to delete their own blogs
CREATE POLICY "Allow users to delete their own blogs" ON blogs
  FOR DELETE USING (auth.uid()::text = userId);

-- Create storage policy for blog images
CREATE POLICY "Allow public read access to blog images" ON storage.objects
  FOR SELECT USING (bucket_id = 'blogs');

CREATE POLICY "Allow authenticated users to upload blog images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'blogs' AND auth.role() = 'authenticated');
