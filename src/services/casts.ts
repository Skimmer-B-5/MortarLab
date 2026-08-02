import { supabase } from "../lib/supabase";
import type { Cast } from "../types/database";

export async function getAllCasts(): Promise<Cast[]> {
  const { data, error } = await supabase
    .from("casts")
    .select("*")
    .order("batch_number", { ascending: true });

  if (error) throw error;

  return (data ?? []) as Cast[];
}

export async function getCast(id: number): Promise<Cast> {
  const { data, error } = await supabase
    .from("casts")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data as Cast;
}

export async function getNextBatchNumber(): Promise<number> {
  const { data, error } = await supabase
    .from("casts")
    .select("batch_number")
    .order("batch_number", { ascending: false })
    .limit(1);

  if (error) throw error;

  return data && data.length
    ? data[0].batch_number + 1
    : 1;
}

function addDays(date: string, days: number): string {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function buildSpecimens(
  castId: number,
  batchNumber: number,
  castDate: string
) {
  const letters = [
    "A", "B", "C",
    "D", "E", "F",
    "G", "H", "I",
  ];

  return letters.map((letter, index) => ({
    cast_id: castId,

    display_id: `${batchNumber}${letter}`,

    prism_letter: letter,

    target_age:
      index < 3
        ? 7
        : index < 6
        ? 28
        : 90,

    unmould_date: addDays(castDate, 1),

    demould_weight: null,

    pre_test_weight: null,

    flexural_strength: null,

    tested_date: null,

    remarks: null,
  }));
}

function buildEvents(
  castId: number,
  castDate: string
) {
  return [
    {
      cast_id: castId,
      event_type: "Casting",
      event_date: castDate,
      completed: false,
    },

    {
      cast_id: castId,
      event_type: "Unmould",
      event_date: addDays(castDate, 1),
      completed: false,
    },

    {
      cast_id: castId,
      event_type: "7 Day Test",
      event_date: addDays(castDate, 7),
      completed: false,
    },

    {
      cast_id: castId,
      event_type: "28 Day Test",
      event_date: addDays(castDate, 28),
      completed: false,
    },

    {
      cast_id: castId,
      event_type: "90 Day Test",
      event_date: addDays(castDate, 90),
      completed: false,
    },
  ];
}

export async function createCast(data: {
  cast_date: string;
  wc_ratio: number;
  rha_percentage: number;
  alcofine_percentage: number;
  notes?: string;
  created_by?: string;
}) {

  console.log("STEP 1 - Creating Batch");

  const batchNumber = await getNextBatchNumber();

  console.log("Batch Number:", batchNumber);

  // ------------------------
  // CREATE CAST
  // ------------------------

  const {
    data: created,
    error: castError,
  } = await supabase
    .from("casts")
    .insert({
      batch_number: batchNumber,
      cast_date: data.cast_date,
      wc_ratio: data.wc_ratio,
      rha_percentage: data.rha_percentage,
      alcofine_percentage: data.alcofine_percentage,
      notes: data.notes ?? "",
      created_by: data.created_by ?? null,
    })
    .select()
    .single();

  if (castError) {
    console.error(castError);
    throw castError;
  }

  console.log("STEP 2 - Cast Created");
  console.table(created);

  // ------------------------
  // CREATE SPECIMENS
  // ------------------------

  const specimenRows = buildSpecimens(
    created.id,
    batchNumber,
    data.cast_date
  );

  console.log("STEP 3 - Creating Specimens");
  console.table(specimenRows);

  const {
    data: specimenData,
    error: specimenError,
  } = await supabase
    .from("specimens")
    .insert(specimenRows)
    .select();

  if (specimenError) {
    console.error(specimenError);
    throw specimenError;
  }

  console.log("STEP 4 - Specimens Created");
  console.table(specimenData);

  // ------------------------
  // CREATE EVENTS
  // ------------------------

  const eventRows = buildEvents(
    created.id,
    data.cast_date
  );

  console.log("STEP 5 - Creating Events");
  console.table(eventRows);

  const {
    data: eventData,
    error: eventError,
  } = await supabase
    .from("events")
    .insert(eventRows)
    .select();

  if (eventError) {
    console.error(eventError);
    throw eventError;
  }

  console.log("STEP 6 - Events Created");
  console.table(eventData);

  console.log("STEP 7 - Batch Complete");

  return created;
}