import type { CalendarEvent } from "../../services/events";

interface Props {
  event: CalendarEvent;
}

export default function EventChip({ event }: Props) {

  const styles = {

    Casting: {
      color: "#2563eb",
      bg: "#ffffff",
    },

    Unmould: {
      color: "#0891b2",
      bg: "#ffffff",
    },

    "7 Day Test": {
      color: "#d97706",
      bg: "#ffffff",
    },

    "28 Day Test": {
      color: "#7c3aed",
      bg: "#ffffff",
    },

    "90 Day Test": {
      color: "#059669",
      bg: "#ffffff",
    },

  } as const;

  const style =
    styles[event.event_type as keyof typeof styles] ?? {
      color: "#64748b",
      bg: "#ffffff",
    };

  const completed = event.completed;

  const castDate = new Date(event.cast_date).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "2-digit",
    }
  );

  const eventName = event.event_type
    .replace(" Test", "")
    .replace(" Day", " DAY");

  return (

    <div
      className="rounded-xl border transition-all duration-150 hover:-translate-y-[1px] hover:shadow-lg"
      style={{
        background: completed ? "#f4f4f5" : style.bg,
        borderLeft: `6px solid ${
          completed ? "#9ca3af" : style.color
        }`,
        borderTop: "1px solid #e5e7eb",
        borderRight: "1px solid #e5e7eb",
        borderBottom: "1px solid #e5e7eb",
        minHeight: "56px",
        padding: "6px 8px",
      }}
    >

      <div
        className="flex justify-between items-center"
        style={{
          fontSize: "10px",
          color: completed ? "#6b7280" : "#64748b",
        }}
      >

        <span>{castDate}</span>

        <span
          style={{
            fontWeight: 800,
            fontSize: "13px",
            color: completed ? "#52525b" : "#111827",
          }}
        >
          #{event.batch_number}
        </span>

      </div>

      <div
        style={{
          marginTop: "6px",
          textAlign: "center",
          fontWeight: 700,
          fontSize: "11px",
          letterSpacing: ".05em",
          color: completed ? "#71717a" : style.color,
        }}
      >
        {eventName}
      </div>

    </div>

  );

}