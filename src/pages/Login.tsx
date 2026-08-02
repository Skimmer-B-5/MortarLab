import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [userId, setUserId] = useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  function handleLogin() {
    if (!userId.trim()) {
      toast.error("Enter your University ID.");
      return;
    }

    const ok = login(userId);

    if (!ok) {
      toast.error("Invalid University ID");
      return;
    }

    toast.success("Welcome");

    navigate("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">

      <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-xl">

        <div className="mb-10 text-center">

          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white">

            <FlaskConical size={40} />

          </div>

          <h1 className="text-4xl font-bold">
            MortarLab
          </h1>

          <p className="mt-2 text-slate-500">
            RHA • Alcofine Flexural Strength Monitoring
          </p>

        </div>

        <label className="mb-2 block text-sm font-semibold uppercase tracking-wide text-slate-500">

          University ID

        </label>

        <input
          value={userId}
          onChange={(e) =>
            setUserId(e.target.value.toUpperCase())
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") handleLogin();
          }}
          placeholder="Enter University ID"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg outline-none transition focus:border-blue-600"
        />

        <button
          onClick={handleLogin}
          className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
        >
          Enter Laboratory
        </button>

        <p className="mt-8 text-center text-sm text-slate-400">
          Department of Civil Engineering
        </p>

      </div>

    </div>
  );
}