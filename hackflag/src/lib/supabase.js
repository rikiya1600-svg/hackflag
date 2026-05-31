import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ユーザーのスコアを取得（なければnull）
export async function getScore(username) {
  const { data, error } = await supabase
    .from('scores')
    .select('*')
    .eq('username', username)
    .single();
  if (error) return null;
  return data;
}

// スコアを保存・更新
export async function saveScore(username, solvedIds, xp) {
  const existing = await getScore(username);

  if (existing) {
    const { error } = await supabase
      .from('scores')
      .update({ solved_ids: solvedIds, xp, updated_at: new Date().toISOString() })
      .eq('username', username);
    return !error;
  } else {
    const { error } = await supabase
      .from('scores')
      .insert({ username, solved_ids: solvedIds, xp });
    return !error;
  }
}

// ランキング上位10件を取得
export async function getRanking() {
  const { data, error } = await supabase
    .from('scores')
    .select('username, xp, solved_ids')
    .order('xp', { ascending: false })
    .limit(10);
  if (error) return [];
  return data;
}