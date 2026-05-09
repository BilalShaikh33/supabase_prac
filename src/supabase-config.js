import { createClient } from "@supabase/supabase-js";
const supabaseurl = import.meta.env.supabaseUrl
const supabaseapikey = import.meta.env.apiKey

export const supabase= createClient(supabaseurl,supabaseapikey)