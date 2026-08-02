import { useState } from "react";
import { Save } from "lucide-react";

interface Props {
  specimenId: string;
  age: number;
  beforeWeight?: number | null;
  afterWeight?: number | null;
  strength?: number | null;
  remarks?: string | null;

  onSave: (data: {
    beforeWeight: number | null;
    afterWeight: number | null;
    strength: number | null;
    remarks: string;
  }) => Promise<void>;
}

export default function SpecimenEntryCard({
  specimenId,
  age,
  beforeWeight,
  afterWeight,
  strength,
  remarks,
  onSave,
}: Props) {
  const [before, setBefore] = useState(
    beforeWeight?.toString() ?? ""
  );

  const [after, setAfter] = useState(
    afterWeight?.toString() ?? ""
  );

  const [flexural, setFlexural] = useState(
    strength?.toString() ?? ""
  );

  const [note, setNote] = useState(
    remarks ?? ""
  );

  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);

    await onSave({
      beforeWeight:
        before === "" ? null : Number(before),

      afterWeight:
        after === "" ? null : Number(after),

      strength:
        flexural === "" ? null : Number(flexural),

      remarks: note,
    });

    setSaving(false);
  }

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">

      <div className="mb-5 flex items-center justify-between">

        <div>

          <h3 className="text-lg font-bold">
            {specimenId}
          </h3>

          <p className="text-sm text-slate-500">
            {age}-Day Specimen
          </p>

        </div>

      </div>

      <div className="grid gap-4 md:grid-cols-2">

        <div>

          <label className="mb-2 block text-sm font-medium">
            Before Cure Weight
          </label>

          <input
            type="number"
            step="0.001"
            value={before}
            onChange={(e) => setBefore(e.target.value)}
            className="w-full rounded-lg border p-3"
          />

        </div>

        <div>

          <label className="mb-2 block text-sm font-medium">
            After Cure Weight
          </label>

          <input
            type="number"
            step="0.001"
            value={after}
            onChange={(e) => setAfter(e.target.value)}
            className="w-full rounded-lg border p-3"
          />

        </div>

      </div>

      <div className="mt-4">

        <label className="mb-2 block text-sm font-medium">
          Flexural Strength (MPa)
        </label>

        <input
          type="number"
          step="0.01"
          value={flexural}
          onChange={(e) => setFlexural(e.target.value)}
          className="w-full rounded-lg border p-3"
        />

      </div>

      <div className="mt-4">

        <label className="mb-2 block text-sm font-medium">
          Remarks
        </label>

        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full rounded-lg border p-3"
        />

      </div>

      <div className="mt-6 flex justify-end">

        <button
          disabled={saving}
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Save size={18} />

          {saving ? "Saving..." : "Save"}
        </button>

      </div>

    </div>
  );
}