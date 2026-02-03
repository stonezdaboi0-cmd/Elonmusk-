-- Create participants table to store giveaway entries
CREATE TABLE public.participants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT,
  email TEXT,
  phone TEXT,
  answers JSONB DEFAULT '[]'::jsonb,
  qualified BOOLEAN DEFAULT false,
  ip_address TEXT,
  user_agent TEXT,
  referrer TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add index for faster lookups
CREATE INDEX idx_participants_email ON public.participants(email);
CREATE INDEX idx_participants_created_at ON public.participants(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public giveaway)
CREATE POLICY "Anyone can submit entries" 
ON public.participants 
FOR INSERT 
WITH CHECK (true);

-- Only authenticated admins can view entries (we'll add admin check later if needed)
-- For now, no one can read via API - data only accessible via Lovable Cloud backend
CREATE POLICY "No public read access" 
ON public.participants 
FOR SELECT 
USING (false);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_participants_updated_at
BEFORE UPDATE ON public.participants
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();