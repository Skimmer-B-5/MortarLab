import { useEffect, useState } from "react";
import { X, TriangleAlert } from "lucide-react";

import type { Cast } from "../../types/database";
import type { Specimen } from "../../types/database";

interface Props {
  open: boolean;
  batch: Cast | null;
  specimens: Specimen[];
  onClose: () => void;
  onSave: (
    batchData: {
      cast_date: string;
      wc_ratio: number;
      rha_percentage: number;
      alcofine_percentage: number;
      notes: string;
    },
    specimens: Specimen[]
  ) => void;
}

export default function EditBatchModal({
  open,
  batch,
  specimens,
  onClose,
  onSave,
}: Props) {

  const [castDate, setCastDate] = useState("");

  const [wcRatio, setWcRatio] = useState(0.5);

  const [rha, setRha] = useState(0);

  const [alcofine, setAlcofine] = useState(0);

  const [notes, setNotes] = useState("");

  const [editedSpecimens, setEditedSpecimens] =
    useState<Specimen[]>([]);

  useEffect(() => {

    if (!batch) return;

    setCastDate(batch.cast_date);

    setWcRatio(batch.wc_ratio);

    setRha(batch.rha_percentage);

    setAlcofine(batch.alcofine_percentage);

    setNotes(batch.notes ?? "");

    setEditedSpecimens(
      specimens.map((s) => ({ ...s }))
    );

  }, [batch, specimens]);

  if (!open || !batch) return null;

  function updateSpecimen(
    id: number,
    key: keyof Specimen,
    value: number | string | null
  ) {

    setEditedSpecimens((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              [key]: value,
            }
          : s
      )
    );

  }

  function daysRemaining(targetAge: number) {

    const cast = new Date(castDate);

    cast.setDate(
      cast.getDate() + targetAge
    );

    const diff =
      cast.getTime() -
      new Date().getTime();

    return Math.floor(
      diff / (1000 * 60 * 60 * 24)
    );

  }

  function Warning({
    targetAge,
  }: {
    targetAge: number;
  }) {

    const remaining =
      daysRemaining(targetAge);

    if (remaining <= 0) return null;

    return (

      <div className="mb-5 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-700">

        <TriangleAlert size={18}/>

        Test day is still

        <strong>{remaining}</strong>

        day(s) away.

        Saving is still allowed.

      </div>

    );

  }

  return (

    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40">

      <div className="mx-auto my-8 w-full max-w-7xl rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h2 className="text-3xl font-bold">

              Edit Batch #{batch.batch_number}

            </h2>

            <p className="mt-1 text-slate-500">

              Modify mix proportions, specimen
              weights and flexural strengths.

            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >

            <X size={22}/>

          </button>

        </div>

        <div className="space-y-8 p-8">

          {/* MIX DETAILS */}

          <div className="rounded-xl border p-6">

            <h3 className="mb-6 text-xl font-bold">

              Mix Details

            </h3>

            <div className="grid grid-cols-2 gap-5">

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Cast Date

                </label>

                <input
                  type="date"
                  value={castDate}
                  onChange={(e)=>
                    setCastDate(e.target.value)
                  }
                  className="w-full rounded-lg border p-3"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Water Cement Ratio

                </label>

                <input
                  type="number"
                  step="0.01"
                  value={wcRatio}
                  onChange={(e)=>
                    setWcRatio(
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border p-3"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">

                  RHA %

                </label>

                <input
                  type="number"
                  value={rha}
                  onChange={(e)=>
                    setRha(
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border p-3"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">

                  Alcofine %

                </label>

                <input
                  type="number"
                  value={alcofine}
                  onChange={(e)=>
                    setAlcofine(
                      Number(e.target.value)
                    )
                  }
                  className="w-full rounded-lg border p-3"
                />

              </div>

            </div>

            <div className="mt-5">

              <label className="mb-2 block text-sm font-medium">

                Notes

              </label>

              <textarea
                rows={4}
                value={notes}
                onChange={(e)=>
                  setNotes(e.target.value)
                }
                className="w-full rounded-lg border p-3"
              />

            </div>

          </div>
                    {/* DEMOULD WEIGHTS */}

          <div className="rounded-xl border p-6">

            <h3 className="mb-6 text-xl font-bold">
              Demould Weights
            </h3>

            <div className="grid grid-cols-3 gap-5">

              {editedSpecimens.map((specimen) => (

                <div
                  key={specimen.id}
                  className="rounded-xl border bg-slate-50 p-4 shadow-sm"
                >

                  <div className="mb-4 text-center">

                    <div className="text-2xl font-bold">

                      {specimen.prism_letter}

                    </div>

                    <div className="text-xs text-slate-500">

                      Prism

                    </div>

                  </div>

                  <input
                    type="number"
                    step="0.01"
                    placeholder="Weight (g)"
                    value={specimen.demould_weight ?? ""}
                    onChange={(e)=>

                      updateSpecimen(

                        specimen.id,

                        "demould_weight",

                        e.target.value === ""
                          ? null
                          : Number(e.target.value)

                      )

                    }
                    className="w-full rounded-lg border p-3 text-center"
                  />

                </div>

              ))}

            </div>

          </div>

          {/* 7 DAY */}

          <div className="rounded-xl border p-6">

            <h3 className="mb-4 text-xl font-bold">

              7 Day Test

            </h3>

            <Warning targetAge={7}/>

            <table className="min-w-full">

              <thead className="border-b bg-slate-50">

                <tr>

                  <th className="px-3 py-3 text-left">

                    Prism

                  </th>

                  <th className="px-3 py-3 text-left">

                    Weight Before Test (g)

                  </th>

                  <th className="px-3 py-3 text-left">

                    Flexural Strength (MPa)

                  </th>

                </tr>

              </thead>

              <tbody>

                {editedSpecimens
                  .filter((s)=>s.target_age===7)
                  .map((specimen)=>(

                  <tr
                    key={specimen.id}
                    className="border-b"
                  >

                    <td className="px-3 py-3 font-semibold">

                      {specimen.prism_letter}

                    </td>

                    <td className="px-3 py-3">

                      <input
                        type="number"
                        step="0.01"
                        value={specimen.pre_test_weight ?? ""}
                        onChange={(e)=>

                          updateSpecimen(

                            specimen.id,

                            "pre_test_weight",

                            e.target.value === ""
                              ? null
                              : Number(e.target.value)

                          )

                        }
                        className="w-40 rounded-lg border p-2"
                      />

                    </td>

                    <td className="px-3 py-3">

                      <input
                        type="number"
                        step="0.01"
                        value={specimen.flexural_strength ?? ""}
                        onChange={(e)=>

                          updateSpecimen(

                            specimen.id,

                            "flexural_strength",

                            e.target.value === ""
                              ? null
                              : Number(e.target.value)

                          )

                        }
                        className="w-40 rounded-lg border p-2"
                      />

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* 28 DAY */}

          <div className="rounded-xl border p-6">

            <h3 className="mb-4 text-xl font-bold">

              28 Day Test

            </h3>

            <Warning targetAge={28}/>

            <table className="min-w-full">

              <thead className="border-b bg-slate-50">

                <tr>

                  <th className="px-3 py-3 text-left">

                    Prism

                  </th>

                  <th className="px-3 py-3 text-left">

                    Weight Before Test (g)

                  </th>

                  <th className="px-3 py-3 text-left">

                    Flexural Strength (MPa)

                  </th>

                </tr>

              </thead>

              <tbody>

                {editedSpecimens
                  .filter((s)=>s.target_age===28)
                  .map((specimen)=>(

                  <tr
                    key={specimen.id}
                    className="border-b"
                  >

                    <td className="px-3 py-3 font-semibold">

                      {specimen.prism_letter}

                    </td>

                    <td className="px-3 py-3">

                      <input
                        type="number"
                        step="0.01"
                        value={specimen.pre_test_weight ?? ""}
                        onChange={(e)=>

                          updateSpecimen(

                            specimen.id,

                            "pre_test_weight",

                            e.target.value === ""
                              ? null
                              : Number(e.target.value)

                          )

                        }
                        className="w-40 rounded-lg border p-2"
                      />

                    </td>

                    <td className="px-3 py-3">

                      <input
                        type="number"
                        step="0.01"
                        value={specimen.flexural_strength ?? ""}
                        onChange={(e)=>

                          updateSpecimen(

                            specimen.id,

                            "flexural_strength",

                            e.target.value === ""
                              ? null
                              : Number(e.target.value)

                          )

                        }
                        className="w-40 rounded-lg border p-2"
                      />

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* 90 DAY */}

          <div className="rounded-xl border p-6">

            <h3 className="mb-4 text-xl font-bold">

              90 Day Test

            </h3>

            <Warning targetAge={90}/>

            <table className="min-w-full">

              <thead className="border-b bg-slate-50">

                <tr>

                  <th className="px-3 py-3 text-left">

                    Prism

                  </th>

                  <th className="px-3 py-3 text-left">

                    Weight Before Test (g)

                  </th>

                  <th className="px-3 py-3 text-left">

                    Flexural Strength (MPa)

                  </th>

                </tr>

              </thead>

              <tbody>

                {editedSpecimens
                  .filter((s)=>s.target_age===90)
                  .map((specimen)=>(

                  <tr
                    key={specimen.id}
                    className="border-b"
                  >

                    <td className="px-3 py-3 font-semibold">

                      {specimen.prism_letter}

                    </td>

                    <td className="px-3 py-3">

                      <input
                        type="number"
                        step="0.01"
                        value={specimen.pre_test_weight ?? ""}
                        onChange={(e)=>

                          updateSpecimen(

                            specimen.id,

                            "pre_test_weight",

                            e.target.value === ""
                              ? null
                              : Number(e.target.value)

                          )

                        }
                        className="w-40 rounded-lg border p-2"
                      />

                    </td>

                    <td className="px-3 py-3">

                      <input
                        type="number"
                        step="0.01"
                        value={specimen.flexural_strength ?? ""}
                        onChange={(e)=>

                          updateSpecimen(

                            specimen.id,

                            "flexural_strength",

                            e.target.value === ""
                              ? null
                              : Number(e.target.value)

                          )

                        }
                        className="w-40 rounded-lg border p-2"
                      />

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
                    {/* FOOTER */}

          <div className="flex items-center justify-between border-t pt-6">

            <div className="text-sm text-slate-500">

              All modifications will be recorded in the activity log.

            </div>

            <div className="flex gap-3">

              <button
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-5 py-3 hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={() => {

                  const confirmed = window.confirm(

`Save all changes to Batch ${batch.batch_number}?

This will:

• Update the batch information
• Update all specimen weights
• Update flexural strengths
• Shift calendar events if the cast date changed
• Record the changes in the activity log

Continue?`

                  );

                  if (!confirmed) return;

                  onSave(

                    {

                      cast_date: castDate,

                      wc_ratio: wcRatio,

                      rha_percentage: rha,

                      alcofine_percentage: alcofine,

                      notes,

                    },

                    editedSpecimens

                  );

                }}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Save Changes
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}