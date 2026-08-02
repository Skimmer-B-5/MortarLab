import {
  Bell,
  CalendarDays,
  LogOut,
  User,
} from "lucide-react";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

export default function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {

    logout();

    navigate("/login");

  }

  return (

    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">

      {/* Left */}

      <div>

        <h1 className="text-xl font-bold text-slate-800">
          MortarLab
        </h1>

        <p className="text-sm text-slate-500">
          Flexural Strength Monitoring System
        </p>

      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        {/* Date */}

        <div className="hidden items-center gap-2 text-slate-600 md:flex">

          <CalendarDays size={18} />

          <span>
            {dayjs().format("dddd, DD MMM YYYY")}
          </span>

        </div>

        {/* Notifications */}

        <button
          className="relative rounded-lg p-2 hover:bg-slate-100"
          title="Notifications"
        >

          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>

        </button>

        {/* User */}

        <div className="flex items-center gap-3 rounded-lg bg-slate-100 px-3 py-2">

          <User size={18} />

          <div>

            <p className="font-semibold">
              {user?.name}
            </p>

            <p className="text-xs text-slate-500">
              {user?.university_id}
            </p>

          </div>

        </div>

        {/* Logout */}

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-500 p-2 text-white transition hover:bg-red-600"
          title="Logout"
        >

          <LogOut size={18} />

        </button>

      </div>

    </header>

  );

}