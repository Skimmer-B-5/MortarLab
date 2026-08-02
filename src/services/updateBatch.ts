import { supabase } from "../lib/supabase";
import type { Specimen } from "../types/database";

function addDays(date: string, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export async function updateBatch(
  batchId: number,
  batchData: {
    cast_date: string;
    wc_ratio: number;
    rha_percentage: number;
    alcofine_percentage: number;
    notes: string;
  },
  specimens: Specimen[]
) {

  // -----------------------
  // Update Cast
  // -----------------------

  const { error: castError } =
    await supabase
      .from("casts")
      .update(batchData)
      .eq("id", batchId);

  if (castError) throw castError;

  // -----------------------
  // Update Specimens
  // -----------------------

  for (const specimen of specimens) {

    const { error } =
      await supabase
        .from("specimens")
        .update({

          demould_weight:
            specimen.demould_weight,

          pre_test_weight:
            specimen.pre_test_weight,

          flexural_strength:
            specimen.flexural_strength,

          remarks:
            specimen.remarks,

        })
        .eq("id", specimen.id);

    if (error) throw error;

  }

  // -----------------------
  // Update Calendar Events
  // -----------------------

  const updates = [

    ["Casting",0],

    ["Unmould",1],

    ["7 Day Test",7],

    ["28 Day Test",28],

    ["90 Day Test",90],

  ] as const;

  for (const [type,days] of updates){

    const { error } =
      await supabase
        .from("events")
        .update({

          event_date:
            addDays(batchData.cast_date,days)

        })
        .eq("cast_id",batchId)
        .eq("event_type",type);

    if(error) throw error;

  }

}