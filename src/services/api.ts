import { ScanResponse } from '../types';
import { supabase } from '../lib/supabase';

// API functions
export const scanListing = async (url: string, plan: 'free' | 'deep-analysis' = 'free'): Promise<ScanResponse> => {
  try {
    const { data, error } = await supabase.functions.invoke('scan-listing', {
      body: { url, plan }
    });

    if (error) {
      console.error('Scan error:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Scan failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Scan failed',
      plan: plan,
      model: 'gpt-3.5-turbo',
      results: {},
      metadata: {
        scanDate: new Date().toISOString(),
        listingId: '',
        cached: false
      }
    };
  }
};

export const getUserProfile = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};

export const getScanHistory = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('scans')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Error fetching scan history:', error);
    return [];
  }
};

export const upgradePlan = async (plan: 'deep-analysis') => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('users')
      .update({ plan })
      .eq('id', user.id);

    if (error) {
      throw error;
    }

    return { success: true };
  } catch (error) {
    console.error('Plan upgrade failed:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Plan upgrade failed' 
    };
  }
};