import { createClient } from '@supabase/supabase-js';

// Supabase client for browser (client components)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Streamer {
    id: string;
    username: string;
    platform: string;
    profile_url: string;
    avatar_url?: string;
    display_name?: string;
    description?: string;
    follower_count: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface Clip {
    id: string;
    streamer_id: string;
    clip_id: string;
    title?: string;
    url: string;
    thumbnail_url?: string;
    duration?: number;
    view_count: number;
    created_at_platform?: string;
    is_processed: boolean;
    created_at: string;
    updated_at: string;
}

export interface Job {
    id: string;
    clip_id: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress: number;
    input_path?: string;
    output_path?: string;
    error_message?: string;
    started_at?: string;
    completed_at?: string;
    created_at: string;
    updated_at: string;
}

export interface Setting {
    id: string;
    key: string;
    value: any;
    description?: string;
    created_at: string;
    updated_at: string;
}

// Helper functions
export const streamersApi = {
    // Get all streamers
    async getAll() {
        const { data, error } = await supabase
            .from('streamers')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data as Streamer[];
    },

    // Get streamer by ID
    async getById(id: string) {
        const { data, error } = await supabase
            .from('streamers')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data as Streamer;
    },

    // Get streamer by username
    async getByUsername(username: string) {
        const { data, error } = await supabase
            .from('streamers')
            .select('*')
            .eq('username', username)
            .single();

        if (error) throw error;
        return data as Streamer;
    },

    // Create streamer
    async create(streamer: Partial<Streamer>) {
        const { data, error } = await supabase
            .from('streamers')
            .insert([streamer])
            .select()
            .single();

        if (error) throw error;
        return data as Streamer;
    },

    // Update streamer
    async update(id: string, updates: Partial<Streamer>) {
        const { data, error } = await supabase
            .from('streamers')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data as Streamer;
    },

    // Delete streamer
    async delete(id: string) {
        const { error } = await supabase
            .from('streamers')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    // Get clips for a streamer
    async getClips(streamerId: string) {
        const { data, error } = await supabase
            .from('clips')
            .select('*')
            .eq('streamer_id', streamerId)
            .order('created_at_platform', { ascending: false });

        if (error) throw error;
        return data as Clip[];
    }
};

export const clipsApi = {
    // Get all clips
    async getAll(limit = 50) {
        const { data, error } = await supabase
            .from('clips')
            .select('*, streamers(*)')
            .order('view_count', { ascending: false })
            .limit(limit);

        if (error) throw error;
        return data;
    },

    // Get top clips
    async getTop(limit = 10) {
        const { data, error } = await supabase
            .from('clips')
            .select('*, streamers(*)')
            .order('view_count', { ascending: false })
            .limit(limit);

        if (error) throw error;
        return data;
    },

    // Create clip
    async create(clip: Partial<Clip>) {
        const { data, error } = await supabase
            .from('clips')
            .insert([clip])
            .select()
            .single();

        if (error) throw error;
        return data as Clip;
    },

    // Update clip
    async update(id: string, updates: Partial<Clip>) {
        const { data, error } = await supabase
            .from('clips')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data as Clip;
    }
};

export const jobsApi = {
    // Get all jobs
    async getAll() {
        const { data, error } = await supabase
            .from('jobs')
            .select('*, clips(*)')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    },

    // Get job by ID
    async getById(id: string) {
        const { data, error } = await supabase
            .from('jobs')
            .select('*, clips(*)')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    // Create job
    async create(job: Partial<Job>) {
        const { data, error } = await supabase
            .from('jobs')
            .insert([job])
            .select()
            .single();

        if (error) throw error;
        return data as Job;
    },

    // Update job progress
    async updateProgress(id: string, progress: number, status?: string) {
        const updates: any = { progress };
        if (status) updates.status = status;

        const { data, error } = await supabase
            .from('jobs')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data as Job;
    }
};

export const settingsApi = {
    // Get setting by key
    async get(key: string) {
        const { data, error } = await supabase
            .from('settings')
            .select('*')
            .eq('key', key)
            .single();

        if (error) throw error;
        return data as Setting;
    },

    // Update setting
    async update(key: string, value: any) {
        const { data, error } = await supabase
            .from('settings')
            .update({ value })
            .eq('key', key)
            .select()
            .single();

        if (error) throw error;
        return data as Setting;
    }
};
