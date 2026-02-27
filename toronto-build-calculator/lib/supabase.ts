import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface CalculationLog {
  lot_frontage: number;
  lot_depth: number;
  front_setback: number;
  has_laneway: boolean;
  is_corner: boolean;
}

export async function logCalculation(data: CalculationLog): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('calculations').insert([data]);
  } catch {
    // Silently fail — analytics logging should never break the app
  }
}
