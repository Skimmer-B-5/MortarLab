interface MixStatus {
  rha: number;
  alcofine: number;
  wcRatio: number;

  status:
    | "Completed"
    | "Testing"
    | "Casting"
    | "Scheduled"
    | "Pending";

  batchNumber?: number;
}

interface Props {
  data: MixStatus[];
  onOpenBatch?: (batchNumber: number) => void;
}

const MIXES = [
  { rha: 0, alcofine: 0, label: "Control" },
  { rha: 5, alcofine: 5, label: "5 / 5" },
  { rha: 10, alcofine: 5, label: "10 / 5" },
  { rha: 5, alcofine: 10, label: "5 / 10" },
  { rha: 10, alcofine: 10, label: "10 / 10" },
  { rha: 15, alcofine: 10, label: "15 / 10" },
  { rha: 10, alcofine: 15, label: "10 / 15" },
  { rha: 20, alcofine: 5, label: "20 / 5" },
  { rha: 5, alcofine: 20, label: "5 / 20" },
];

function badge(status: MixStatus["status"]) {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-700";

    case "Testing":
      return "bg-blue-100 text-blue-700";

    case "Casting":
      return "bg-orange-100 text-orange-700";

    case "Scheduled":
      return "bg-yellow-100 text-yellow-700";

    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function MixMatrix({
  data,
  onOpenBatch,
}: Props) {
  function find(
    rha: number,
    alcofine: number,
    wc: number
  ) {
    return data.find(
      (x) =>
        x.rha === rha &&
        x.alcofine === alcofine &&
        x.wcRatio === wc
    );
  }

  return (
    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-6">

        <h2 className="text-2xl font-bold">
          Mix Progress Matrix
        </h2>

      </div>

      <table className="min-w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-4 py-3 text-left">
              Mix
            </th>

            <th className="px-4 py-3 text-center">
              w/c 0.50
            </th>

            <th className="px-4 py-3 text-center">
              w/c 0.45
            </th>

          </tr>

        </thead>

        <tbody>

          {MIXES.map((mix) => {

            const a = find(
              mix.rha,
              mix.alcofine,
              0.5
            );

            const b = find(
              mix.rha,
              mix.alcofine,
              0.45
            );

            return (

              <tr
                key={mix.label}
                className="border-t"
              >

                <td className="px-4 py-3 font-medium">
                  {mix.label}
                </td>

                {[a, b].map((cell, index) => (

                  <td
                    key={index}
                    className="px-4 py-3 text-center"
                  >

                    {cell ? (

                      <button
                        onClick={() =>
                          cell.batchNumber &&
                          onOpenBatch?.(
                            cell.batchNumber
                          )
                        }
                        className={`rounded-full px-3 py-1 text-sm ${badge(
                          cell.status
                        )}`}
                      >
                        {cell.status}

                        {cell.batchNumber &&
                          ` (#${cell.batchNumber})`}
                      </button>

                    ) : (

                      <span className="text-slate-400">
                        —
                      </span>

                    )}

                  </td>

                ))}

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>
  );
}