// Điền URL và anon/publishable key của project Supabase tại đây.
// KHÔNG BAO GIỜ đưa service_role key hoặc secret key vào file này.
window.TRTHANHDZ_SUPABASE_URL = 'https://yhrpcbzynbdrkmbhsnyd.supabase.co';
window.TRTHANHDZ_SUPABASE_ANON_KEY = 'sb_publishable_YhP_re4KdblgaMLCVX6-CQ_3ad2XCNL';
if (window.supabase && window.TRTHANHDZ_SUPABASE_URL.startsWith('https://') && !window.TRTHANHDZ_SUPABASE_URL.includes('YOUR-PROJECT') && !window.TRTHANHDZ_SUPABASE_ANON_KEY.includes('YOUR_SUPABASE')) {
  window.TRTHANHDZ_SB = window.supabase.createClient(window.TRTHANHDZ_SUPABASE_URL, window.TRTHANHDZ_SUPABASE_ANON_KEY);
}
