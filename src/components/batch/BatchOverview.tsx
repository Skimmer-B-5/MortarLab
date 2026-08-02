import {
  Beaker,
  FlaskConical,
  Droplets,
  Weight,
} from "lucide-react";

interface Props {

  batchNumber: number;

  castDate: string;

  wcRatio: number;

  rha: number;

  alcofine: number;

  specimens: number;

}

function Card({
  icon,
  title,
  value,
}: any) {

  return (

    <div className="rounded-xl border bg-white p-5 shadow-sm">

      <div className="mb-3 flex items-center gap-2 text-slate-500">

        {icon}

        <span>{title}</span>

      </div>

      <div className="text-2xl font-bold">

        {value}

      </div>

    </div>

  );

}

export default function BatchOverview({

  batchNumber,

  castDate,

  wcRatio,

  rha,

  alcofine,

  specimens,

}: Props) {

  return (

    <div className="space-y-6">

      <div className="rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white">

        <h1 className="text-4xl font-bold">

          Batch {batchNumber}

        </h1>

        <p className="mt-2 opacity-90">

          Cast on {castDate}

        </p>

      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        <Card

          icon={<Beaker size={18}/>}

          title="RHA"

          value={`${rha}%`}

        />

        <Card

          icon={<FlaskConical size={18}/>}

          title="Alcofine"

          value={`${alcofine}%`}

        />

        <Card

          icon={<Droplets size={18}/>}

          title="Water/Cement"

          value={wcRatio}

        />

        <Card

          icon={<Weight size={18}/>}

          title="Specimens"

          value={specimens}

        />

      </div>

    </div>

  );

}