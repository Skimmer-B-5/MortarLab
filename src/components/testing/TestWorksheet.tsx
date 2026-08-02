import { useMemo, useState } from "react";
import type { Specimen } from "../../types/database";

interface Props {
  batchNumber: number;
  age: 7 | 28 | 90;
  specimens: Specimen[];

  onSave: (updated: Specimen[]) => Promise<void>;
}

export default function TestWorksheet({
  batchNumber,
  age,
  specimens,
  onSave,
}: Props) {
  const [rows, setRows] = useState(specimens);

  function update(
    index: number,
    key: keyof Specimen,
    value: string
  ) {
    const copy = [...rows];

    (copy[index] as any)[key] =
      value === ""
        ? null
        : key === "remarks"
        ? value
        : Number(value);

    setRows(copy);
  }

  const average = useMemo(() => {
    const values = rows
      .map((r) => r.flexural_strength)
      .filter(
        (v): v is number =>
          v !== null && v !== undefined
      );

    if (!values.length) return "-";

    return (
      values.reduce((a, b) => a + b, 0) /
      values.length
    ).toFixed(2);
  }, [rows]);

  return (
    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-6">

        <h2 className="text-2xl font-bold">
          Batch {batchNumber}
        </h2>

        <p className="text-slate-500">
          {age}-Day Flexural Test
        </p>

      </div>

      <table className="min-w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-3 py-3 text-left">
              Specimen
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

          {rows.map((row, i) => (

            <tr
              key={row.id}
              className="border-t"
            >

              <td className="px-3 py-3 font-semibold">
                {row.display_id}
              </td>

              <td className="px-3 py-2">

                <input
                  className="w-24 rounded border p-2"
                  type="number"
                  step="0.001"
                  value={row.demould_weight ?? ""}
                  onChange={(e) =>
                    update(
                      i,
                      "demould_weight",
                      e.target.value
                    )
                  }
                />

              </td>

              <td className="px-3 py-2">

                <input
                  className="w-24 rounded border p-2"
                  type="number"
                  step="0.001"
                  value={row.pre_test_weight ?? ""}
                  onChange={(e) =>
                    update(
                      i,
                      "pre_test_weight",
                      e.target.value
                    )
                  }
                />

              </td>

              <td className="px-3 py-2">

                <input
                  className="w-24 rounded border p-2"
                  type="number"
                  step="0.01"
                  value={row.flexural_strength ?? ""}
                  onChange={(e) =>
                    update(
                      i,
                      "flexural_strength",
                      e.target.value
                    )
                  }
                />

              </td>

              <td className="px-3 py-2">

                <input
                  className="w-full rounded border p-2"
                  value={row.remarks ?? ""}
                  onChange={(e) =>
                    update(
                      i,
                      "remarks",
                      e.target.value
                    )
                  }
                />

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="flex items-center justify-between border-t bg-slate-50 p-6">

        <div>

          <span className="text-sm text-slate-500">
            Average Strength
          </span>

          <div className="text-2xl font-bold">
            {average} MPa
          </div>

        </div>

        <button
          onClick={() => onSave(rows)}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Save Test Results
        </button>

      </div>

    </div>
  );
}