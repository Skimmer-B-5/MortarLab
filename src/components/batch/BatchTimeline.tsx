import {
  Beaker,
  Droplets,
  Ruler,
  BarChart3,
  Trophy,
  CheckCircle2,
  Circle,
} from "lucide-react";

interface TimelineItem {
  title: string;
  date: string;
  completed: boolean;
}

interface Props {
  events: TimelineItem[];
}

function icon(title: string) {
  switch (title) {
    case "Casting":
      return <Beaker size={18} />;

    case "Unmould":
      return <Droplets size={18} />;

    case "7 Day Test":
      return <Ruler size={18} />;

    case "28 Day Test":
      return <BarChart3 size={18} />;

    case "90 Day Test":
      return <Trophy size={18} />;

    default:
      return <Circle size={18} />;
  }
}

export default function BatchTimeline({
  events,
}: Props) {

  return (

    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-5">

        <h2 className="text-xl font-bold">

          Timeline

        </h2>

      </div>

      <div className="p-6">

        {events.map((event, index) => (

          <div
            key={index}
            className="relative flex gap-4 pb-8 last:pb-0"
          >

            {index !== events.length - 1 && (

              <div className="absolute left-[8px] top-8 h-full w-0.5 bg-slate-300" />

            )}

            <div
              className={`rounded-full p-2 ${
                event.completed
                  ? "bg-green-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              {icon(event.title)}
            </div>

            <div className="flex-1">

              <div className="flex items-center justify-between">

                <h3 className="font-semibold">

                  {event.title}

                </h3>

                {event.completed && (

                  <CheckCircle2
                    size={18}
                    className="text-green-600"
                  />

                )}

              </div>

              <p className="text-sm text-slate-500">

                {event.date}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}