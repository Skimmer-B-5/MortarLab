interface Props {
  title: string;
  strengths: (number | null | undefined)[];
}

export default function BatchStatistics({
  title,
  strengths,
}: Props) {
  const values = strengths.filter(
    (v): v is number => v !== null && v !== undefined
  );

  const count = values.length;

  const average =
    count === 0
      ? 0
      : values.reduce((a, b) => a + b, 0) / count;

  const maximum =
    count === 0 ? 0 : Math.max(...values);

  const minimum =
    count === 0 ? 0 : Math.min(...values);

  const standardDeviation = (() => {
    if (count <= 1) return 0;

    const variance =
      values.reduce(
        (sum, value) =>
          sum + Math.pow(value - average, 2),
        0
      ) /
      (count - 1);

    return Math.sqrt(variance);
  })();

  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-bold">
        {title}
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <Stat
          label="Specimens Tested"
          value={count.toString()}
        />

        <Stat
          label="Average"
          value={
            count
              ? `${average.toFixed(2)} MPa`
              : "-"
          }
        />

        <Stat
          label="Maximum"
          value={
            count
              ? `${maximum.toFixed(2)} MPa`
              : "-"
          }
        />

        <Stat
          label="Minimum"
          value={
            count
              ? `${minimum.toFixed(2)} MPa`
              : "-"
          }
        />

        <Stat
          label="Std. Deviation"
          value={
            count > 1
              ? standardDeviation.toFixed(3)
              : "-"
          }
        />

        <Stat
          label="Variation"
          value={
            count > 1
              ? `${(
                  (standardDeviation / average) *
                  100
                ).toFixed(2)} %`
              : "-"
          }
        />

      </div>

    </div>
  );
}

interface StatProps {
  label: string;
  value: string;
}

function Stat({
  label,
  value,
}: StatProps) {
  return (
    <div className="rounded-lg border p-4">

      <div className="text-sm text-slate-500">
        {label}
      </div>

      <div className="mt-2 text-xl font-bold">
        {value}
      </div>

    </div>
  );
}