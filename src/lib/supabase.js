import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const insertLead = async (email, category = null) => {
  if (!email) return { error: { message: "Email requerido" } };

  const { data, error } = await supabase
    .from("leads")
    .insert([{ email, category }]);

  // Devolvemos el error tal cual lo da Supabase (objeto con code, message, etc.)
  return { data, error };
};