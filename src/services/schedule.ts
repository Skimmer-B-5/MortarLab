import { supabase } from "../lib/supabase";

export async function rescheduleBatch(
  castId: number,
  newDate: string
) {
  const { error } = await supabase.rpc(
    "reschedule_batch",
    {
      p_cast_id: castId,
      p_new_cast_date: newDate,
    }
  );

  if (error) throw error;
}