import {
  LayoutDashboard,
  CalendarDays,
  FlaskConical,
  Boxes,
  BarChart3,
  ClipboardList,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menu = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Calendar",
    path: "/calendar",
    icon: CalendarDays,
  },
  {
    name: "Casts",
    path: "/casts",
    icon: FlaskConical,
  },
  {
    name: "Specimens",
    path: "/specimens",
    icon: Boxes,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: BarChart3,
  },
  {
    name: "Activity",
    path: "/activity",
    icon: ClipboardList,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-[calc(100vh-64px)] bg-slate-900 text-white shadow-lg">

      {/* Logo */}
      <div className="border-b border-slate-700 p-6">

        <h1 className="text-2xl font-bold">
          MortarLab
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Flexural Strength Tracker
        </p>

      </div>

      {/* Navigation */}

      <nav className="p-4 space-y-2">

        {menu.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition-all ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }`
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>

            </NavLink>
          );
        })}
      </nav>

    </aside>
  );
}