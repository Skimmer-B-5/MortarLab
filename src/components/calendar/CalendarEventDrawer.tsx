import {
  X,
  Beaker,
  Droplets,
  Ruler,
  BarChart3,
  Trophy,
  CheckCircle2,
} from "lucide-react";

import type { CalendarEvent } from "../../services/events";

interface Props {
  open: boolean;
  event: CalendarEvent | null;
  onClose: () => void;
  onRefresh: () => void;
}

export default function CalendarEventDrawer({
  open,
  event,
  onClose,
}: Props) {
  if (!open || !event) return null;

  function icon(event: CalendarEvent) {

  switch (event.event_type) {

    case "Casting":
      return <Beaker size={22} />;

    case "Unmould":
      return <Droplets size={22} />;

    case "7 Day Test":
      return <Ruler size={22} />;

    case "28 Day Test":
      return <BarChart3 size={22} />;

    case "90 Day Test":
      return <Trophy size={22} />;

    default:
      return null;

  }

}

  return (
    <div className="fixed inset-0 z-50 flex">

      {/* Overlay */}

      <div
        className="flex-1 bg-black/40"
        onClick={onClose}
      />

      {/* Drawer */}

      <div className="w-[420px] bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <div className="flex items-center gap-2">

             {icon(event)} 

              <h2 className="text-2xl font-bold">

                Batch {event.batch_number}

              </h2>

            </div>

            <p className="mt-1 text-slate-500">

              {event.event_type}

            </p>

          </div>

          <button
            onClick={onClose}
          >
            <X />
          </button>

        </div>

        <div className="space-y-5 p-6">

          <Info
            label="Cast Date"
            value={event.cast_date}
          />

          <Info
            label="Event Date"
            value={event.event_date}
          />

          <Info
            label="Mix"
            value={event.mix}
          />

          <div>

            <p className="mb-2 font-semibold">

              Status

            </p>

            {event.completed ? (

              <div className="flex items-center gap-2 text-green-600">

                <CheckCircle2 size={18} />

                Completed

              </div>

            ) : (

              <div className="text-orange-600">

                Pending

              </div>

            )}

          </div>

          <div className="border-t pt-5">

            <button
              className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Open Batch
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>

      <p className="text-sm text-slate-500">

        {label}

      </p>

      <p className="font-semibold">

        {value}

      </p>

    </div>
  );
}