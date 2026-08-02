import {
  Beaker,
  Droplets,
  Ruler,
  BarChart3,
  Trophy,
} from "lucide-react";

export default function CalendarLegend() {
  const items = [
    {
      icon: <Beaker size={16} />,
      label: "Casting",
      color: "bg-blue-600",
    },
    {
      icon: <Droplets size={16} />,
      label: "Demould",
      color: "bg-cyan-600",
    },
    {
      icon: <Ruler size={16} />,
      label: "7 Day Test",
      color: "bg-amber-500",
    },
    {
      icon: <BarChart3 size={16} />,
      label: "28 Day Test",
      color: "bg-purple-600",
    },
    {
      icon: <Trophy size={16} />,
      label: "90 Day Test",
      color: "bg-emerald-600",
    },
  ];

  return (
    <div className="rounded-xl bg-white p-5 shadow">

      <h3 className="mb-4 text-lg font-bold">
        Legend
      </h3>

      <div className="space-y-3">

        {items.map((item) => (

          <div
            key={item.label}
            className="flex items-center gap-3"
          >

            <div
              className={`rounded-md p-2 text-white ${item.color}`}
            >
              {item.icon}
            </div>

            <span className="text-sm font-medium">
              {item.label}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}