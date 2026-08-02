import { supabase } from "../lib/supabase";

export interface CalendarEvent {
  id: number;

  cast_id: number;

  batch_number: number;

  cast_date: string;

  event_type: string;

  event_date: string;

  completed: boolean;

  mix: string;
}

export async function getEvents(): Promise<CalendarEvent[]> {
  const { data, error } = await supabase
    .from("events")
    .select(`
      id,
      cast_id,
      event_type,
      event_date,
      completed,
      casts (
        batch_number,
        cast_date,
        rha_percentage,
        alcofine_percentage
      )
    `)
    .order("event_date", {
      ascending: true,
    });

  if (error) throw error;

  return (
    data?.map((event: any) => ({
      id: event.id,

      cast_id: event.cast_id,

      batch_number:
        event.casts?.batch_number ?? 0,

      cast_date:
        event.casts?.cast_date ?? "",

      event_type: event.event_type,

      event_date: event.event_date,

      completed: event.completed,

      mix: `${event.casts?.rha_percentage ?? 0}% RHA • ${
        event.casts?.alcofine_percentage ?? 0
      }% AF`,
    })) ?? []
  );
}

export async function updateEventDate(
  id: number,
  newDate: string
) {
  const { error } = await supabase
    .from("events")
    .update({
      event_date: newDate,
    })
    .eq("id", id);

  if (error) throw error;
}