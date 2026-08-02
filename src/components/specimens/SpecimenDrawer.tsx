import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

import type { Specimen } from "../../types/database";
import { updateSpecimen } from "../../services/specimens";

interface SpecimenDrawerProps {
  open: boolean;
  specimen: Specimen | null;
  onClose: () => void;
  onSaved: () => void;
}

export default function SpecimenDrawer({
  open,
  specimen,
  onClose,
  onSaved,
}: SpecimenDrawerProps) {
  const [beforeWeight, setBeforeWeight] = useState("");
  const [afterWeight, setAfterWeight] = useState("");
  const [strength, setStrength] = useState("");
  const [remarks, setRemarks] = useState("");

  useEffect(() => {
    if (!specimen) return;

    setBeforeWeight(specimen.demould_weight?.toString() ?? "");
    setAfterWeight(specimen.pre_test_weight?.toString() ?? "");
    setStrength(specimen.flexural_strength?.toString() ?? "");
    setRemarks(specimen.remarks ?? "");
  }, [specimen]);

  if (!open || !specimen) return null;
  const currentSpecimen = specimen;

  async function handleSave() {
    try {
      await updateSpecimen(currentSpecimen.id, {
        demould_weight:
          beforeWeight === "" ? null : Number(beforeWeight),

        pre_test_weight:
          afterWeight === "" ? null : Number(afterWeight),

        flexural_strength:
          strength === "" ? null : Number(strength),

        remarks,
      });

      toast.success("Specimen updated.");

      onSaved();

      onClose();

    } catch (err) {

      console.error(err);

      toast.error("Failed to update specimen.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">

      <div className="h-full w-full max-w-lg overflow-y-auto bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h2 className="text-2xl font-bold">
              {specimen.display_id}
            </h2>

            <p className="text-slate-500">
              {specimen.target_age}-Day Specimen
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X />
          </button>

        </div>

        <div className="space-y-5 p-6">

          <div>

            <label className="mb-2 block font-medium">
              Weight Before Cure (g)
            </label>

            <input
              type="number"
              step="0.001"
              value={beforeWeight}
              onChange={(e) => setBeforeWeight(e.target.value)}
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Weight After Cure (g)
            </label>

            <input
              type="number"
              step="0.001"
              value={afterWeight}
              onChange={(e) => setAfterWeight(e.target.value)}
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Flexural Strength (MPa)
            </label>

            <input
              type="number"
              step="0.01"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Remarks
            </label>

            <textarea
              rows={4}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div className="flex justify-end gap-3 border-t pt-5">

            <button
              onClick={onClose}
              className="rounded-lg border px-5 py-3"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
            >
              Save
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}