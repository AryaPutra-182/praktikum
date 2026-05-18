import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ufjxoxzjnrkabyjirszt.supabase.co';
const supabaseAnonKey = 'sb_publishable_nkI5orWw4Kz3Qx3LdB3vhA_pLnn7UP4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
