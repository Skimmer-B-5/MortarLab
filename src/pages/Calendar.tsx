import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

import {
  CalendarDays,
  RefreshCcw,
} from "lucide-react";

import {
  getEvents,
  updateEventDate,
} from "../services/events";

import type {
  CalendarEvent,
} from "../services/events";

import EventChip from "../components/calendar/EventChip";
import CalendarLegend from "../components/calendar/CalendarLegend";

export default function Calendar() {

  const navigate = useNavigate();
  const [events, setEvents] = useState<
    CalendarEvent[]
  >([]);
  useEffect(() => {
  console.log("Calendar Events");
  console.table(events);
}, [events]);

 

  const [loading, setLoading] =
    useState(true);

  async function loadEvents() {

    setLoading(true);

    try {

      const data = await getEvents();

      setEvents(data);

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    loadEvents();

  }, []);

  function color(type: string) {

    switch (type) {

      case "Casting":
        return "#2563eb";

      case "Unmould":
        return "#0891b2";

      case "7 Day Test":
        return "#d97706";

      case "28 Day Test":
        return "#7c3aed";

      case "90 Day Test":
        return "#059669";

      default:
        return "#64748b";

    }

  }

  return (

    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex items-center justify-between">

        <div>

          <div className="flex items-center gap-3">

            <CalendarDays
              size={28}
            />

            <div>

              <h1 className="text-3xl font-bold">
                Laboratory Calendar
              </h1>

              <p className="text-slate-500">
                Casting • Demoulding • Testing Schedule
              </p>

            </div>

          </div>

        </div>

        <button
          onClick={loadEvents}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-slate-50"
        >

          <RefreshCcw size={16} />

          Refresh

        </button>

      </div>

      {/* CONTENT */}

      <div className="grid gap-6 lg:grid-cols-4">

        {/* CALENDAR */}

        <div className="lg:col-span-3 rounded-xl bg-white shadow">

          {loading ? (

            <div className="flex h-[700px] items-center justify-center">

              Loading Calendar...

            </div>

          ) : (

            <div className="p-5">

              <FullCalendar

                plugins={[
                  dayGridPlugin,
                  interactionPlugin,
                ]}

                initialView="dayGridMonth"

                editable

                selectable

                height="auto"

                dayMaxEvents={5}

                eventDisplay="block"

                events={events.map((e) => ({

                  id: e.id.toString(),

                  extendedProps: {
  calendarEvent: e,
},

                  date: e.event_date,

                  backgroundColor: color(
                    e.event_type
                  ),

                  borderColor: color(
                    e.event_type
                  ),

                 

                }))}

                eventContent={(info) => {

                  const event =
                    info.event.extendedProps
                      .calendarEvent as CalendarEvent;

                  return (

                    <EventChip
                      event={event}
                    />

                  );

                }}

                eventClick={(info) => {

  const event =
    info.event.extendedProps
      .calendarEvent as CalendarEvent;

  navigate(`/batches/${event.cast_id}`);

}}

                                eventDrop={async (info) => {

                  const event =
                    info.event.extendedProps
                      .calendarEvent as CalendarEvent;

                  const confirmed = window.confirm(
                    `Move Batch ${event.batch_number} (${event.event_type}) to ${info.event.startStr}?\n\nThis only moves this event.\n(Automatic batch rescheduling will be added later.)`
                  );

                  if (!confirmed) {

                    info.revert();

                    return;

                  }

                  try {

                    await updateEventDate(
                      event.id,
                      info.event.startStr
                    );

                    await loadEvents();

                  } catch (err) {

                    console.error(err);

                    info.revert();

                    alert("Unable to move event.");

                  }

                }}

               eventDidMount={(info) => {

  info.el.style.background = "transparent";

  info.el.style.border = "none";

  info.el.style.padding = "2px";

  info.el.style.boxShadow = "none";

}}

                headerToolbar={{

                  left: "prev,next today",

                  center: "title",

                  right:
                    "dayGridMonth,dayGridWeek",

                }}

                buttonText={{

                  today: "Today",

                  month: "Month",

                  week: "Week",

                }}

              />

            </div>

          )}

        </div>

        {/* SIDEBAR */}

        <div className="space-y-6">

          <CalendarLegend />

          <div className="rounded-xl bg-white p-5 shadow">

            <h3 className="mb-4 text-lg font-bold">
              Statistics
            </h3>

            <div className="space-y-3">

              <div className="flex justify-between">

                <span>Total Events</span>

                <strong>
                  {events.length}
                </strong>

              </div>

              <div className="flex justify-between">

                <span>Completed</span>

                <strong>
                  {
                    events.filter(
                      (e) => e.completed
                    ).length
                  }
                </strong>

              </div>

              <div className="flex justify-between">

                <span>Pending</span>

                <strong>
                  {
                    events.filter(
                      (e) => !e.completed
                    ).length
                  }
                </strong>

              </div>

            </div>

          </div>

        </div>

      </div>

      

    </div>

  );

}

