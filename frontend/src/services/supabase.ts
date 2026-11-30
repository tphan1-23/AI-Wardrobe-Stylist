import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";
import { supabaseAccountGateway, type AccountClientLike } from "./accountGateway";
import { supabaseAddGateway, type AddClientLike } from "./addGateway";
import { supabaseClosetGateway, type ClosetClientLike } from "./closetGateway";
import { supabaseHistoryGateway, type HistoryClientLike } from "./historyGateway";
import { supabaseGateway, type SupabaseLike } from "./householdGateway";
import { supabaseTodayGateway, type TodayClientLike } from "./todayGateway";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error(
    "Missing EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY. Copy .env.example to frontend/.env.local and fill them in.",
  );
}

export const supabase = createClient(url, anonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    // Only the website receives a Google sign-in in its own address.
    detectSessionInUrl: Platform.OS === "web",
  },
});

// supabase-js's generic query types are too deep for TypeScript to check against
// the small SupabaseLike interface, so the cast lives here, in one place.
export const accountGateway = supabaseAccountGateway(supabase as unknown as AccountClientLike);
export const gateway = supabaseGateway(supabase as unknown as SupabaseLike);
export const todayGateway = supabaseTodayGateway(supabase as unknown as TodayClientLike);
export const addGateway = supabaseAddGateway(supabase as unknown as AddClientLike);
export const closetGateway = supabaseClosetGateway(supabase as unknown as ClosetClientLike);
export const historyGateway = supabaseHistoryGateway(supabase as unknown as HistoryClientLike);