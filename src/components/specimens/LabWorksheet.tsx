import { useEffect, useMemo, useState } from "react";
import type { Specimen } from "../../types/database";

interface Props {
  title: string;
  specimens: Specimen[];
  onSave: (specimens: Specimen[]) => Promise<void>;
}

export default function LabWorksheet({
  title,
  specimens,
  onSave,
}: Props) {
  const [rows, setRows] = useState<Specimen[]>([]);

  useEffect(() => {
    setRows(specimens);
  }, [specimens]);

  function updateRow(
    index: number,
    field: keyof Specimen,
    value: string
  ) {
    const copy = [...rows];

    const numericFields = [
      "demould_weight",
      "pre_test_weight",
      "flexural_strength",
    ];

    if (numericFields.includes(field as string)) {
      (copy[index] as any)[field] =
        value === "" ? null : Number(value);
    } else {
      (copy[index] as any)[field] = value;
    }

    setRows(copy);
  }

  const strengths = useMemo(() => {
    return rows
      .map((r) => r.flexural_strength)
      .filter(
        (v): v is number =>
          v !== null && v !== undefined
      );
  }, [rows]);

  const average = useMemo(() => {
    if (strengths.length === 0) return 0;

    return (
      strengths.reduce((a, b) => a + b, 0) /
      strengths.length
    );
  }, [strengths]);

  const stdDev = useMemo(() => {
    if (strengths.length <= 1) return 0;

    const variance =
      strengths.reduce(
        (sum, x) => sum + Math.pow(x - average, 2),
        0
      ) /
      (strengths.length - 1);

    return Math.sqrt(variance);
  }, [strengths, average]);

  const cv =
    average === 0
      ? 0
      : (stdDev / average) * 100;

  return (
    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-6">

        <h2 className="text-2xl font-bold">
          {title}
        </h2>

      </div>

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-3 py-3 text-left">
                ID
              </th>

              <th className="px-3 py-3 text-left">
                Before
              </th>

              <th className="px-3 py-3 text-left">
                After
              </th>

              <th className="px-3 py-3 text-left">
                Strength
              </th>

              <th className="px-3 py-3 text-left">
                Remarks
              </th>

            </tr>

          </thead>

          <tbody>

            {rows.map((row, index) => (

              <tr
                key={row.id}
                className="border-t"
              >

                <td className="px-3 py-3 font-semibold">
                  {row.display_id}
                </td>

                <td className="px-3 py-2">

                  <input
                    type="number"
                    step="0.001"
                    value={row.demould_weight ?? ""}
                    onChange={(e) =>
                      updateRow(
                        index,
                        "demould_weight",
                        e.target.value
                      )
                    }
                    className="w-28 rounded border p-2"
                  />

                </td>

                <td className="px-3 py-2">

                  <input
                    type="number"
                    step="0.001"
                    value={row.pre_test_weight ?? ""}
                    onChange={(e) =>
                      updateRow(
                        index,
                        "pre_test_weight",
                        e.target.value
                      )
                    }
                    className="w-28 rounded border p-2"
                  />

                </td>

                <td className="px-3 py-2">

                  <input
                    type="number"
                    step="0.01"
                    value={row.flexural_strength ?? ""}
                    onChange={(e) =>
                      updateRow(
                        index,
                        "flexural_strength",
                        e.target.value
                      )
                    }
                    className="w-28 rounded border p-2"
                  />

                </td>

                <td className="px-3 py-2">

                  <input
                    value={row.remarks ?? ""}
                    onChange={(e) =>
                      updateRow(
                        index,
                        "remarks",
                        e.target.value
                      )
                    }
                    className="w-full rounded border p-2"
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="grid grid-cols-3 gap-4 border-t bg-slate-50 p-6">

        <div>
          <div className="text-sm text-slate-500">
            Average Strength
          </div>

          <div className="text-xl font-bold">
            {average.toFixed(2)} MPa
          </div>
        </div>

        <div>
          <div className="text-sm text-slate-500">
            Standard Deviation
          </div>

          <div className="text-xl font-bold">
            {stdDev.toFixed(3)}
          </div>
        </div>

        <div>
          <div className="text-sm text-slate-500">
            Coefficient of Variation
          </div>

          <div className="text-xl font-bold">
            {cv.toFixed(2)}%
          </div>
        </div>

      </div>

      <div className="flex justify-end border-t p-6">

        <button
          onClick={() => onSave(rows)}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Save All
        </button>

      </div>

    </div>
  );
}