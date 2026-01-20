-- CritFeed Database Schema
-- PostgreSQL / Supabase

-- ====================================
-- 1. STREAMERS TABLE
-- ====================================
CREATE TABLE IF NOT EXISTS streamers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(255) NOT NULL UNIQUE,
    platform VARCHAR(50) DEFAULT 'kick' NOT NULL,
    profile_url TEXT NOT NULL,
    avatar_url TEXT,
    display_name VARCHAR(255),
    description TEXT,
    follower_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster username lookups
CREATE INDEX idx_streamers_username ON streamers(username);
CREATE INDEX idx_streamers_platform ON streamers(platform);
CREATE INDEX idx_streamers_active ON streamers(is_active);

-- ====================================
-- 2. CLIPS TABLE
-- ====================================
CREATE TABLE IF NOT EXISTS clips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    streamer_id UUID NOT NULL REFERENCES streamers(id) ON DELETE CASCADE,
    clip_id VARCHAR(255) NOT NULL UNIQUE,
    title TEXT,
    url TEXT NOT NULL,
    thumbnail_url TEXT,
    duration INTEGER, -- seconds
    view_count INTEGER DEFAULT 0,
    created_at_platform TIMESTAMP WITH TIME ZONE,
    is_processed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_clips_streamer ON clips(streamer_id);
CREATE INDEX idx_clips_views ON clips(view_count DESC);
CREATE INDEX idx_clips_created ON clips(created_at_platform DESC);
CREATE INDEX idx_clips_processed ON clips(is_processed);

-- ====================================
-- 3. JOBS TABLE (Video Processing)
-- ====================================
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clip_id UUID NOT NULL REFERENCES clips(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'pending' NOT NULL,
    -- Status values: pending, processing, completed, failed
    progress INTEGER DEFAULT 0, -- 0-100
    input_path TEXT,
    output_path TEXT,
    error_message TEXT,
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_jobs_clip ON jobs(clip_id);
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_created ON jobs(created_at DESC);

-- ====================================
-- 4. SETTINGS TABLE
-- ====================================
CREATE TABLE IF NOT EXISTS settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key VARCHAR(255) NOT NULL UNIQUE,
    value JSONB NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Default settings
INSERT INTO settings (key, value, description) VALUES
    ('automation_mode', '"manual"', 'Automation mode: manual, semi-auto, full-auto'),
    ('max_video_duration', '120', 'Maximum video duration in seconds'),
    ('watermark_position', '"bottom-right"', 'Watermark position on video'),
    ('watermark_text', '"@critfeed.tr"', 'Watermark text to overlay'),
    ('clips_per_day', '10', 'Number of clips to process per day'),
    ('auto_select_top', '10', 'Number of top clips to auto-select')
ON CONFLICT (key) DO NOTHING;

-- ====================================
-- 5. TRIGGERS (Auto-update timestamps)
-- ====================================

-- Function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to all tables
CREATE TRIGGER update_streamers_updated_at
    BEFORE UPDATE ON streamers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clips_updated_at
    BEFORE UPDATE ON clips
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at
    BEFORE UPDATE ON jobs
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_settings_updated_at
    BEFORE UPDATE ON settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ====================================
-- 6. ROW LEVEL SECURITY (Optional)
-- ====================================
-- Enable RLS if needed for multi-user support
-- ALTER TABLE streamers ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE clips ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- ====================================
-- 7. SAMPLE DATA (for testing)
-- ====================================
-- You can add sample streamers for testing
-- INSERT INTO streamers (username, profile_url, display_name) VALUES
--     ('xqc', 'https://kick.com/xqc', 'xQc'),
--     ('trainwreckstv', 'https://kick.com/trainwreckstv', 'Trainwreckstv');
