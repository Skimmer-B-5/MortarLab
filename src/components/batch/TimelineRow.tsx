interface TimelineRowProps {
  title: string;
  date: string;
  done: boolean;
}

export default function TimelineRow({
  title,
  date,
  done,
}: TimelineRowProps) {

  return (

    <div
      className={`flex items-center justify-between rounded-xl border p-4 transition ${
        done
          ? "border-green-200 bg-green-50"
          : "border-slate-200 bg-white"
      }`}
    >

      <div className="flex items-center gap-3">

        <div
          className={`h-3 w-3 rounded-full ${
            done
              ? "bg-green-600"
              : "bg-slate-300"
          }`}
        />

        <div>

          <div className="font-semibold">
            {title}
          </div>

          <div className="text-sm text-slate-500">
            {date}
          </div>

        </div>

      </div>

      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          done
            ? "bg-green-600 text-white"
            : "bg-slate-200 text-slate-700"
        }`}
      >

        {done ? "Completed" : "Pending"}

      </span>

    </div>

  );

}