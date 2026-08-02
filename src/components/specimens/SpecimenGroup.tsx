import type { Specimen } from "../../types/database";

interface SpecimenGroupProps {
  title: string;
  age: number;
  specimens: Specimen[];
  onSelect?: (specimen: Specimen) => void;
}

export default function SpecimenGroup({
  title,
  age,
  specimens,
  onSelect,
}: SpecimenGroupProps) {
  return (
    <div className="rounded-xl bg-white shadow">

      <div className="border-b px-6 py-4">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl font-bold">
              {title}
            </h2>

            <p className="text-sm text-slate-500">
              {age}-Day Flexural Test
            </p>

          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium">
            {specimens.length} Specimens
          </span>

        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-4 py-3 text-left">
                Specimen
              </th>

              <th className="px-4 py-3 text-left">
                Before Cure
              </th>

              <th className="px-4 py-3 text-left">
                After Cure
              </th>

              <th className="px-4 py-3 text-left">
                Strength
              </th>

              <th className="px-4 py-3 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {specimens.map((specimen) => {

              const completed =
                specimen.flexural_strength !== null &&
                specimen.flexural_strength !== undefined;

              return (

                <tr
                  key={specimen.id}
                  onClick={() => onSelect?.(specimen)}
                  className="cursor-pointer border-t transition hover:bg-slate-50"
                >

                  <td className="px-4 py-3 font-semibold">
                    {specimen.display_id}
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
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        completed
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {completed ? "Completed" : "Pending"}
                    </span>

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>

    </div>
  );
}