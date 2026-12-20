"use server";
import { supabase } from "@/lib/supabase";
export async function saveLead(name: string, phone: string) {
  if (!supabase || typeof name !== "string" || typeof phone !== "string")
    return false;
  const digits = phone.replace(/\D/g, "");
  if (!name.trim() || name.length > 90 || !/^\d{10,15}$/.test(digits))
    return false;
  const { error } = await supabase
    .from("leads")
    .insert({ name: name.trim(), phone: digits, source: "landing_page_cta" });
  return !error;
}
