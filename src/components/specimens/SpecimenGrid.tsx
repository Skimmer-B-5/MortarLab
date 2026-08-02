import {
  CheckCircle2,
  Clock3,
  AlertTriangle,
} from "lucide-react";

interface Specimen {

  id:number;

  display_id:string;

  target_age:number;

  tested:boolean;

  overdue:boolean;

}

interface Props{

  specimens:Specimen[];

  onSelect:(id:number)=>void;

}

export default function SpecimenGrid({

  specimens,

  onSelect,

}:Props){

  function color(specimen:Specimen){

    if(specimen.tested)
      return "bg-green-600 text-white";

    if(specimen.overdue)
      return "bg-red-600 text-white";

    return "bg-amber-400 text-black";

  }

  function icon(specimen:Specimen){

    if(specimen.tested)
      return <CheckCircle2 size={18}/>;

    if(specimen.overdue)
      return <AlertTriangle size={18}/>;

    return <Clock3 size={18}/>;

  }

  return(

    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-5">

        <h2 className="text-xl font-bold">

          Specimens

        </h2>

      </div>

      <div className="grid grid-cols-3 gap-4 p-6">

        {specimens.map(specimen=>(

          <button

            key={specimen.id}

            onClick={()=>onSelect(specimen.id)}

            className={`rounded-xl p-5 transition hover:scale-105 ${color(specimen)}`}

          >

            <div className="mb-4 flex justify-between">

              {icon(specimen)}

              <span className="text-xs">

                {specimen.target_age}D

              </span>

            </div>

            <div className="text-2xl font-bold">

              {specimen.display_id}

            </div>

          </button>

        ))}

      </div>

    </div>

  );

}