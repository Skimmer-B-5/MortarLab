import { supabase } from "../lib/supabase";

export interface ActivityEntry {
  user_id: string;
  table_name: string;
  action: "INSERT" | "UPDATE" | "DELETE";
  record_id: string;
  old_value?: unknown;
  new_value?: unknown;
}

export async function logActivity(entry: ActivityEntry) {
  const { error } = await supabase
    .from("activity_logs")
    .insert({
      user_id: entry.user_id,
      table_name: entry.table_name,
      action: entry.action,
      record_id: entry.record_id,
      old_value: entry.old_value ?? null,
      new_value: entry.new_value ?? null,
    });

  if (error) throw error;
}

export async function getActivityLogs() {
  const { data, error } = await supabase
    .from("activity_logs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}