import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export const isSupabaseConfigured = () => !!supabase;

// Helper functions for template CRUD
export async function saveTemplate(template: any, userId?: string) {
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  const { data, error } = await supabase
    .from('templates')
    .insert({
      ...template,
      user_id: userId,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getUserTemplates(userId: string) {
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  const { data, error } = await supabase
    .from('templates')
    .select('*')
    .eq('user_id', userId);

  if (error) throw error;
  return data;
}

export async function saveCertificateHistory(certificateData: any, userId?: string) {
  if (!supabase) {
    return null; // Gracefully handle when Supabase is not configured
  }

  const { data, error } = await supabase
    .from('certificates')
    .insert({
      ...certificateData,
      user_id: userId,
    })
    .select()
    .single();

  if (error) console.error('Failed to save certificate history:', error);
  return data;
}
