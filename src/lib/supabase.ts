import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.NEXT_PUBLIC_SUPABASE_URL || 'https://pvhehlezherfpihnveft.supabase.co';
const supabaseKey = import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_81mrw4_fqxOf9xHu6243RQ_dGqm7mis';

export const supabase = createClient(supabaseUrl, supabaseKey);
