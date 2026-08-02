import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function Settings() {

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");

    } else {

      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");

    }

  }, [darkMode]);

  return (

    <div className="space-y-6 p-6">

      <div>

        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <p className="text-slate-500">
          Configure MortarLab preferences.
        </p>

      </div>

      <div className="rounded-xl bg-white p-6 shadow">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-lg font-semibold">
              Appearance
            </h2>

            <p className="text-sm text-slate-500">
              Switch between Light and Dark mode.
            </p>

          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center gap-2 rounded-lg px-5 py-3 font-semibold transition ${
              darkMode
                ? "bg-slate-800 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >

            {darkMode ? (
              <>
                <Moon size={18} />
                Dark
              </>
            ) : (
              <>
                <Sun size={18} />
                Light
              </>
            )}

          </button>

        </div>

      </div>

    </div>

  );

}