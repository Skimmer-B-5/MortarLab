import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

import { MIX_OPTIONS } from "../../constants/mixes";
import { createCast } from "../../services/casts";

interface CastFormProps {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

export default function CastForm({
  open,
  onClose,
  onCreated,
}: CastFormProps) {
  const [castDate, setCastDate] = useState("");

  const [wcRatio, setWcRatio] = useState(0.5);

  const [selectedMix, setSelectedMix] = useState(MIX_OPTIONS[0]);

  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!castDate) {
      toast.error("Please select a cast date.");
      return;
    }

    try {
      setLoading(true);

      await createCast({
        cast_date: castDate,
        wc_ratio: wcRatio,
        rha_percentage: selectedMix.rha,
        alcofine_percentage: selectedMix.alcofine,
        notes,
      });

      toast.success("Batch created successfully.");

      setCastDate("");
      setWcRatio(0.5);
      setSelectedMix(MIX_OPTIONS[0]);
      setNotes("");

      onCreated?.();

      onClose();
    } catch (error) {
      console.error(error);

      toast.error("Failed to create batch.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="h-full w-full max-w-lg overflow-y-auto bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h2 className="text-2xl font-bold">
              New Batch
            </h2>

            <p className="text-sm text-slate-500">
              Create a new mortar casting batch.
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-6"
        >

          {/* Cast Date */}

          <div>

            <label className="mb-2 block font-medium">
              Cast Date
            </label>

            <input
              type="date"
              required
              value={castDate}
              onChange={(e) =>
                setCastDate(e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 p-3 focus:border-blue-600 focus:outline-none"
            />

          </div>

          {/* Water Cement Ratio */}

          <div>

            <label className="mb-2 block font-medium">
              Water-Cement Ratio
            </label>

            <select
              value={wcRatio}
              onChange={(e) =>
                setWcRatio(Number(e.target.value))
              }
              className="w-full rounded-lg border border-slate-300 p-3"
            >
              <option value={0.5}>
                0.50
              </option>

              <option value={0.45}>
                0.45
              </option>

            </select>

          </div>

          {/* Mix */}

          <div>

            <label className="mb-2 block font-medium">
              Mix Design
            </label>

            <select
              value={selectedMix.id}
              onChange={(e) => {

                const mix = MIX_OPTIONS.find(
                  (m) => m.id === e.target.value
                );

                if (mix) {
                  setSelectedMix(mix);
                }

              }}
              className="w-full rounded-lg border border-slate-300 p-3"
            >

              {MIX_OPTIONS.map((mix) => (

                <option
                  key={mix.id}
                  value={mix.id}
                >
                  {mix.name}
                </option>

              ))}

            </select>

          </div>

          {/* Percentages */}

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label className="mb-2 block font-medium">
                RHA
              </label>

              <input
                readOnly
                value={`${selectedMix.rha}%`}
                className="w-full rounded-lg border bg-slate-100 p-3"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Alcofine
              </label>

              <input
                readOnly
                value={`${selectedMix.alcofine}%`}
                className="w-full rounded-lg border bg-slate-100 p-3"
              />

            </div>

          </div>

          {/* Notes */}

          <div>

            <label className="mb-2 block font-medium">
              Notes
            </label>

            <textarea
              rows={4}
              value={notes}
              onChange={(e) =>
                setNotes(e.target.value)
              }
              className="w-full rounded-lg border border-slate-300 p-3"
            />

          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-3 border-t pt-5">

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-slate-300 px-5 py-3 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-slate-400"
            >
              {loading ? "Creating..." : "Create Batch"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}