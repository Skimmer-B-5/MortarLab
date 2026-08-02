import { useEffect, useState } from "react";
import { getAllSpecimens } from "../services/specimens";
import type { Specimen } from "../types/database";

export default function Specimens() {
  const [specimens, setSpecimens] = useState<Specimen[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadSpecimens() {
    try {
      setLoading(true);
      const data = await getAllSpecimens();
      setSpecimens(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSpecimens();
  }, []);

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Specimens
        </h1>

        <p className="text-slate-500">
          View and manage all mortar prisms.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>
              <th className="px-4 py-3 text-left">Specimen</th>
              <th className="px-4 py-3 text-left">Age</th>
              <th className="px-4 py-3 text-left">Before Cure</th>
              <th className="px-4 py-3 text-left">After Cure</th>
              <th className="px-4 py-3 text-left">Strength</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan={6} className="p-8 text-center">
                  Loading...
                </td>
              </tr>

            ) : specimens.map((specimen) => (

              <tr
                key={specimen.id}
                className="border-t hover:bg-slate-50 cursor-pointer"
              >
                <td className="px-4 py-3 font-medium">
                  {specimen.display_id}
                </td>

                <td className="px-4 py-3">
                  {specimen.target_age} Day
                </td>

                <td className="px-4 py-3">
                  {specimen.demould_weight ?? "-"}
                </td>

                <td className="px-4 py-3">
                  {specimen.pre_test_weight ?? "-"}
                </td>

                <td className="px-4 py-3">
                  {specimen.flexural_strength ?? "-"}
                </td>

                <td className="px-4 py-3">

                  <span
                    className={`rounded-full px-3 py-1 text-sm ${
                      specimen.flexural_strength
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {specimen.flexural_strength
                      ? "Completed"
                      : "Pending"}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}