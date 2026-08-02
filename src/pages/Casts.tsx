import { useEffect, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import CastForm from "../components/casts/CastForm";
import { getAllCasts } from "../services/casts";
import type { Cast } from "../types/database";
import { useNavigate } from "react-router-dom";
export default function Casts() {
  const [casts, setCasts] = useState<Cast[]>([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
const navigate = useNavigate();
  async function loadCasts() {
    try {
      setLoading(true);

      const data = await getAllCasts();

      setCasts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCasts();
  }, []);

  return (
    <>
      <div className="space-y-6">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              Cast Management
            </h1>

            <p className="text-slate-500">
              Manage mortar casting batches.
            </p>

          </div>

          <div className="flex gap-3">

            <button
              onClick={loadCasts}
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            <button
              onClick={() => setOpenForm(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <Plus size={18} />
              New Batch
            </button>

          </div>

        </div>

        {/* Table */}

        <div className="overflow-hidden rounded-xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="px-4 py-3 text-left">
                  Batch
                </th>

                <th className="px-4 py-3 text-left">
                  Cast Date
                </th>

                <th className="px-4 py-3 text-left">
                  Mix
                </th>

                <th className="px-4 py-3 text-left">
                  W/C
                </th>

                <th className="px-4 py-3 text-left">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={5}
                    className="p-8 text-center"
                  >
                    Loading...
                  </td>

                </tr>

              ) : casts.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="p-8 text-center"
                  >
                    No batches found.
                  </td>

                </tr>

              ) : (

                casts.map((cast) => (

                  <tr
                    key={cast.id}
                    onClick={() => navigate(`/batch/${cast.id}`)}
  className="cursor-pointer border-t transition hover:bg-slate-50"
                    
                  >

                    <td className="px-4 py-3 font-semibold">
                      Batch {cast.batch_number}
                    </td>

                    <td className="px-4 py-3">
                      {cast.cast_date}
                    </td>

                    <td className="px-4 py-3">
                      {cast.rha_percentage}% RHA /{" "}
                      {cast.alcofine_percentage}% AF
                    </td>

                    <td className="px-4 py-3">
                      {cast.wc_ratio}
                    </td>

                    <td className="px-4 py-3">

                      <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">

                        {cast.status}

                      </span>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <CastForm
        open={openForm}
        onClose={() => {
          setOpenForm(false);
          loadCasts();
        }}
        onCreated={loadCasts}
      />
    </>
  );
}