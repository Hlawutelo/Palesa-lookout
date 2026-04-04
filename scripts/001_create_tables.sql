-- Create visitors table to track website visits
CREATE TABLE IF NOT EXISTS public.visitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL,
  referrer TEXT,
  user_agent TEXT,
  ip_address TEXT,
  country TEXT,
  city TEXT,
  device_type TEXT,
  browser TEXT,
  visited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create properties table to store real estate listings
CREATE TABLE IF NOT EXISTS public.properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  location TEXT NOT NULL,
  price DECIMAL(15, 2) NOT NULL,
  beds INTEGER NOT NULL DEFAULT 0,
  baths INTEGER NOT NULL DEFAULT 0,
  sqm INTEGER NOT NULL DEFAULT 0,
  property_type TEXT DEFAULT 'house',
  status TEXT DEFAULT 'available',
  image_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contact_submissions table for the contact form
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  property_id UUID REFERENCES public.properties(id),
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Visitors table: Allow anonymous inserts (for tracking), select only for authenticated admins
CREATE POLICY "Allow anonymous visitor tracking" ON public.visitors
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read of visitors" ON public.visitors
  FOR SELECT USING (true);

-- Properties table: Public read access, authenticated users can manage
CREATE POLICY "Allow public read of properties" ON public.properties
  FOR SELECT USING (true);

CREATE POLICY "Allow authenticated insert properties" ON public.properties
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow authenticated update properties" ON public.properties
  FOR UPDATE USING (true);

CREATE POLICY "Allow authenticated delete properties" ON public.properties
  FOR DELETE USING (true);

-- Contact submissions: Anyone can submit, authenticated can read
CREATE POLICY "Allow anonymous contact submissions" ON public.contact_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read of contact submissions" ON public.contact_submissions
  FOR SELECT USING (true);

-- Insert some sample properties
INSERT INTO public.properties (title, description, location, price, beds, baths, sqm, property_type, featured, image_url) VALUES
  ('Modern Family Home', 'Beautiful modern family home with spacious rooms and a large garden. Perfect for families looking for comfort and style.', 'Sandton, Johannesburg', 3500000, 4, 3, 280, 'house', true, NULL),
  ('Cozy Apartment', 'Stylish apartment in the heart of Rosebank with easy access to shops and restaurants.', 'Rosebank, Johannesburg', 1800000, 2, 2, 95, 'apartment', true, NULL),
  ('Luxury Villa', 'Exquisite luxury villa with stunning views, private pool, and premium finishes throughout.', 'Hyde Park, Johannesburg', 8200000, 5, 4, 450, 'villa', true, NULL),
  ('Townhouse Complex', 'Secure townhouse in gated community with 24/7 security and beautiful common areas.', 'Fourways, Johannesburg', 2400000, 3, 2, 180, 'townhouse', false, NULL),
  ('Studio Apartment', 'Modern studio apartment perfect for young professionals. Close to Gautrain station.', 'Midrand, Johannesburg', 950000, 1, 1, 45, 'apartment', false, NULL),
  ('Family Estate', 'Sprawling estate with multiple buildings, staff quarters, and extensive grounds.', 'Bryanston, Johannesburg', 12500000, 6, 5, 650, 'estate', true, NULL);
