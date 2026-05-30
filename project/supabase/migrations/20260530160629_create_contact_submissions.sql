/*
  # Create contact_submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `business_name` (text, required)
      - `industry` (text)
      - `phone` (text)
      - `message` (text)
      - `plan_interest` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `contact_submissions` table
    - Allow anonymous inserts (public demo request form)
    - Only service role can read submissions (admin access only)

  3. Notes
    - This table stores demo booking requests from the public website
    - Anonymous users can submit forms but cannot read data
    - No user_id required since this is a pre-auth lead capture form
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  business_name text NOT NULL DEFAULT '',
  industry text DEFAULT '',
  phone text DEFAULT '',
  message text DEFAULT '',
  plan_interest text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a contact form"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
