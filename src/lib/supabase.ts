import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xwnaotrkjglczldglbrz.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_NMN8fPbVPX5qJXw9kyMcuw_CuTWBPMn';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
