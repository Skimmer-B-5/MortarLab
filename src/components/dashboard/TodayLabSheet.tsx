import { CalendarDays, Beaker, TestTube2, CheckCircle2 } from "lucide-react";

export interface TodayTask {
  id: string;

  type:
    | "Casting"
    | "Unmould"
    | "7 Day Test"
    | "28 Day Test"
    | "90 Day Test";

  batchNumber: number;

  title: string;

  mix?: string;

  wcRatio?: number;

  specimens?: string[];

  dueTime?: string;

  priority: "High" | "Medium" | "Low";

  action: string;

  onClick?: () => void;
}

interface Props {
  tasks: TodayTask[];
}

function icon(type: TodayTask["type"]) {
  switch (type) {
    case "Casting":
      return <Beaker size={20} />;

    case "Unmould":
      return <CheckCircle2 size={20} />;

    default:
      return <TestTube2 size={20} />;
  }
}

function color(priority: TodayTask["priority"]) {
  switch (priority) {
    case "High":
      return "border-red-500";

    case "Medium":
      return "border-yellow-500";

    default:
      return "border-blue-500";
  }
}

export default function TodayLabSheet({
  tasks,
}: Props) {
  return (
    <div className="rounded-xl bg-white shadow">

      <div className="flex items-center gap-3 border-b p-6">

        <CalendarDays />

        <div>

          <h2 className="text-2xl font-bold">
            Today's Lab Sheet
          </h2>

          <p className="text-slate-500">
            Tasks scheduled for today
          </p>

        </div>

      </div>

      {tasks.length === 0 ? (

        <div className="p-10 text-center text-slate-500">
          Nothing scheduled today.
        </div>

      ) : (

        <div className="space-y-4 p-6">

          {tasks.map((task) => (

            <div
              key={task.id}
              className={`rounded-lg border-l-4 ${color(
                task.priority
              )} border bg-slate-50 p-5`}
            >

              <div className="flex items-start justify-between">

                <div className="flex gap-4">

                  <div className="mt-1">
                    {icon(task.type)}
                  </div>

                  <div>

                    <h3 className="text-lg font-bold">
                      {task.title}
                    </h3>

                    <p className="text-sm text-slate-500">
                      Batch {task.batchNumber}
                    </p>

                    {task.mix && (

                      <p className="mt-1 text-sm">
                        {task.mix}
                      </p>

                    )}

                    {task.wcRatio && (

                      <p className="text-sm">
                        w/c {task.wcRatio}
                      </p>

                    )}

                    {task.specimens &&
                      task.specimens.length > 0 && (

                        <div className="mt-2 flex flex-wrap gap-2">

                          {task.specimens.map((s) => (

                            <span
                              key={s}
                              className="rounded bg-slate-200 px-2 py-1 text-xs"
                            >
                              {s}
                            </span>

                          ))}

                        </div>

                      )}

                  </div>

                </div>

                <button
                  onClick={task.onClick}
                  className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
                >
                  {task.action}
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}