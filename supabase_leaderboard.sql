-- Run this SQL in Supabase SQL Editor to create the leaderboard table

CREATE TABLE leaderboard_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) >= 1 AND char_length(name) <= 50),
  score INTEGER NOT NULL CHECK (score >= 0),
  rank TEXT NOT NULL CHECK (rank IN ('BEGINNER', 'INTERMEDIATE', 'HARD', 'EXPERT')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Index for efficient querying by rank and score
CREATE INDEX idx_leaderboard_rank_score ON leaderboard_records(rank, score DESC);

-- Enable Row Level Security
ALTER TABLE leaderboard_records ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read leaderboard records
CREATE POLICY "Anyone can read leaderboard records"
  ON leaderboard_records
  FOR SELECT
  USING (true);

-- Policy: Anyone can insert leaderboard records (anonymous players)
CREATE POLICY "Anyone can insert leaderboard records"
  ON leaderboard_records
  FOR INSERT
  WITH CHECK (true);
