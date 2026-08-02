import type { BatchSchedule } from "../../utils/scheduleGenerator";

interface Props {
  schedule: BatchSchedule[];
  onConfirm: () => void;
  onCancel: () => void;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB");
}

export default function SchedulePreview({
  schedule,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-6">

        <h2 className="text-2xl font-bold">
          Schedule Preview
        </h2>

        <p className="mt-2 text-slate-500">
          Review the generated casting schedule before creating the batches.
        </p>

      </div>

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-4 py-3 text-left">Batch</th>

              <th className="px-4 py-3 text-left">Mix</th>

              <th className="px-4 py-3 text-left">w/c</th>

              <th className="px-4 py-3 text-left">Cast</th>

              <th className="px-4 py-3 text-left">Unmould</th>

              <th className="px-4 py-3 text-left">7 Day</th>

              <th className="px-4 py-3 text-left">28 Day</th>

              <th className="px-4 py-3 text-left">90 Day</th>

            </tr>

          </thead>

          <tbody>

            {schedule.map((batch) => (

              <tr
                key={batch.batchNumber}
                className="border-t hover:bg-slate-50"
              >

                <td className="px-4 py-3 font-semibold">
                  {batch.batchNumber}
                </td>

                <td className="px-4 py-3">
                  {batch.mix.rha}% RHA /
                  {" "}
                  {batch.mix.alcofine}% AF
                </td>

                <td className="px-4 py-3">
                  {batch.wcRatio.toFixed(2)}
                </td>

                <td className="px-4 py-3">
                  {formatDate(batch.castDate)}
                </td>

                <td className="px-4 py-3">
                  {formatDate(batch.unmouldDate)}
                </td>

                <td className="px-4 py-3">
                  {formatDate(batch.test7Date)}
                </td>

                <td className="px-4 py-3">
                  {formatDate(batch.test28Date)}
                </td>

                <td className="px-4 py-3">
                  {formatDate(batch.test90Date)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="flex justify-end gap-3 border-t p-6">

        <button
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-5 py-3 hover:bg-slate-100"
        >
          Cancel
        </button>

        <button
          onClick={onConfirm}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Confirm Schedule
        </button>

      </div>

    </div>
  );
}