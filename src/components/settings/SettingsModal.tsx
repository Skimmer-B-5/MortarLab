import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({
  open,
  onClose,
}: Props) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b p-5">

          <h2 className="text-2xl font-bold">
            Settings
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20}/>
          </button>

        </div>

        <div className="space-y-5 p-6">

          <div>

            <label className="mb-2 block font-semibold">
              Theme
            </label>

            <select className="w-full rounded-lg border p-3">

              <option>Light</option>

              <option>Dark</option>

            </select>

          </div>

        </div>

      </div>

    </div>

  );

}