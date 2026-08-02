import { Beaker, CalendarDays, FlaskConical, TestTube2 } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white">

        <h1 className="text-4xl font-bold">
          MortarLab
        </h1>

        <p className="mt-2 text-blue-100">
          Rice Husk Ash + Alcofine Flexural Strength Study
        </p>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <Card
          icon={<Beaker size={26} />}
          title="Total Batches"
          value="4 / 18"
          color="bg-blue-600"
        />

        <Card
          icon={<FlaskConical size={26} />}
          title="Specimens"
          value="36"
          color="bg-green-600"
        />

        <Card
          icon={<TestTube2 size={26} />}
          title="Completed Tests"
          value="0"
          color="bg-orange-600"
        />

        <Card
          icon={<CalendarDays size={26} />}
          title="Next Casting"
          value="Wednesday"
          color="bg-purple-600"
        />

      </div>

      {/* Main Grid */}

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Today's Work */}

        <div className="rounded-xl bg-white shadow lg:col-span-2">

          <div className="border-b p-5">

            <h2 className="text-2xl font-bold">
              Today's Work
            </h2>

          </div>

          <div className="space-y-4 p-6">

            <Task
              title="No casting scheduled today"
              color="bg-slate-300"
            />

            <Task
              title="No unmoulding scheduled"
              color="bg-slate-300"
            />

            <Task
              title="No flexural testing scheduled"
              color="bg-slate-300"
            />

          </div>

        </div>

        {/* Progress */}

        <div className="rounded-xl bg-white shadow">

          <div className="border-b p-5">

            <h2 className="text-xl font-bold">
              Overall Progress
            </h2>

          </div>

          <div className="space-y-6 p-6">

            <Progress
              title="0.50 w/c"
              percent={44}
            />

            <Progress
              title="0.45 w/c"
              percent={0}
            />

            <Progress
              title="Entire Project"
              percent={22}
            />

          </div>

        </div>

      </div>

      {/* Remaining Mixes */}

      <div className="rounded-xl bg-white shadow">

        <div className="border-b p-5">

          <h2 className="text-2xl font-bold">
            Remaining Mixes
          </h2>

        </div>

        <div className="grid gap-3 p-6 md:grid-cols-3">

          {[
            "10 / 10",
            "15 / 10",
            "10 / 15",
            "20 / 5",
            "5 / 20",
            "Control (0.45)",
            "5 / 5 (0.45)",
            "10 / 5 (0.45)",
            "5 / 10 (0.45)",
            "10 / 10 (0.45)",
            "15 / 10 (0.45)",
            "10 / 15 (0.45)",
            "20 / 5 (0.45)",
            "5 / 20 (0.45)"
          ].map((mix) => (

            <div
              key={mix}
              className="rounded-lg border p-4 hover:bg-slate-50"
            >
              □ {mix}
            </div>

          ))}

        </div>

      </div>

      {/* Recent Activity */}

      <div className="rounded-xl bg-white shadow">

        <div className="border-b p-5">

          <h2 className="text-2xl font-bold">
            Recent Activity
          </h2>

        </div>

        <div className="divide-y">

          <Activity
            user="Beas"
            action="Created Batch 4"
          />

          <Activity
            user="Krishna"
            action="Updated specimen 2B"
          />

          <Activity
            user="Jerom"
            action="Edited remarks"
          />

        </div>

      </div>

    </div>
  );
}

function Card({
  title,
  value,
  color,
  icon,
}: any) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <div className={`mb-4 inline-flex rounded-lg p-3 text-white ${color}`}>
        {icon}
      </div>

      <div className="text-slate-500">
        {title}
      </div>

      <div className="mt-2 text-3xl font-bold">
        {value}
      </div>

    </div>
  );
}

function Progress({
  title,
  percent,
}: any) {
  return (
    <div>

      <div className="mb-2 flex justify-between">

        <span>{title}</span>

        <span>{percent}%</span>

      </div>

      <div className="h-3 rounded-full bg-slate-200">

        <div
          className="h-3 rounded-full bg-blue-600"
          style={{
            width: `${percent}%`,
          }}
        />

      </div>

    </div>
  );
}

function Task({
  title,
  color,
}: any) {
  return (
    <div className="flex items-center gap-3">

      <div className={`h-4 w-4 rounded-full ${color}`} />

      <span>{title}</span>

    </div>
  );
}

function Activity({
  user,
  action,
}: any) {
  return (
    <div className="flex justify-between p-5">

      <span>

        <strong>{user}</strong>

        {" • "}

        {action}

      </span>

      <span className="text-slate-400">
        Just now
      </span>

    </div>
  );
}