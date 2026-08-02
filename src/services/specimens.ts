import { supabase } from "../lib/supabase";
import type { Specimen } from "../types/database";

export async function getSpecimensByCast(
  castId: number
): Promise<Specimen[]> {
  const { data, error } = await supabase
    .from("specimens")
    .select("*")
    .eq("cast_id", castId)
    .order("display_id", { ascending: true });

  if (error) throw error;

  return (data ?? []) as Specimen[];
}

export async function updateSpecimen(
  id: number,
  values: Partial<Specimen>
) {
  const { data, error } = await supabase
    .from("specimens")
    .update(values)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data as Specimen;
}

export async function getAllSpecimens(): Promise<Specimen[]> {
  const { data, error } = await supabase
    .from("specimens")
    .select("*")
    .order("display_id");

  if (error) throw error;

  return (data ?? []) as Specimen[];
}