import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { updateBatch } from "../services/updateBatch";
import type { Cast } from "../types/database";
import type { Specimen } from "../types/database";
import EditBatchModal from "../components/batch/EditBatchModal";
import DeleteBatchModal from "../components/batch/DeleteBatchModal";
import { getCast } from "../services/casts";
import { getSpecimensByCast } from "../services/specimens";
import TimelineRow from "../components/batch/TimelineRow";
export default function BatchDetails() {
  const { id } = useParams();

  const [editOpen, setEditOpen] = useState(false);
const [deleteOpen, setDeleteOpen] = useState(false);
  const [batch, setBatch] = useState<Cast | null>(null);
  const [specimens, setSpecimens] = useState<Specimen[]>([]);
  const [loading, setLoading] = useState(true);
  function addDays(date: string, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

  async function loadData() {
    if (!id) return;

    try {
      setLoading(true);

      const cast = await getCast(Number(id));
      const specimenData = await getSpecimensByCast(Number(id));

      setBatch(cast);
      setSpecimens(specimenData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="p-8">
        Loading Batch...
      </div>
    );
  }

  if (!batch) {
    return (
      <div className="p-8">
        Batch not found.
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="rounded-xl bg-white p-6 shadow">

        <div className="flex justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              Batch {batch.batch_number}
            </h1>

            <p className="mt-2 text-slate-500">
              {batch.rha_percentage}% RHA • {batch.alcofine_percentage}% Alcofine
            </p>

          </div>

          <div className="text-right">

            <div className="text-sm text-slate-500">
              Cast Date
            </div>

            <div className="text-xl font-semibold">
              {batch.cast_date}
            </div>

          </div>

        </div>
        <div className="flex gap-3">

  <button
    className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
    onClick={() => setEditOpen(true)}
  >
    Edit Batch
  </button>

  <button
    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
    onClick={() => setDeleteOpen(true)}
  >
    Delete
  </button>

</div>
<EditBatchModal
  open={editOpen}
  batch={batch}
  specimens={specimens}
  onClose={() => setEditOpen(false)}
  onSave={async (batchData, updatedSpecimens) => {

  try{

    await updateBatch(

      batch.id,

      batchData,

      updatedSpecimens

    );

    await loadData();

    setEditOpen(false);

    alert("Batch updated successfully.");

  }

  catch(err){

    console.error(err);

    alert("Failed to update batch.");

  }

}}
/>

<DeleteBatchModal
  open={deleteOpen}
  batch={batch}
  onClose={() => setDeleteOpen(false)}
  onDelete={() => {
    setDeleteOpen(false);
  }}
/>
      </div>

      {/* Summary */}

      <div className="grid gap-4 md:grid-cols-4">

        <SummaryCard
          title="Water/Cement"
          value={batch.wc_ratio.toString()}
        />

        <SummaryCard
          title="Specimens"
          value={specimens.length.toString()}
        />

        <SummaryCard
          title="Completed"
          value={
            specimens
              .filter((s) => s.flexural_strength != null)
              .length
              .toString()
          }
        />

        <SummaryCard
          title="Pending"
          value={
            specimens
              .filter((s) => s.flexural_strength == null)
              .length
              .toString()
          }
        />

      </div>
      <div className="rounded-xl bg-white p-6 shadow">

  <h2 className="mb-5 text-xl font-semibold">
    Timeline
  </h2>

  <div className="space-y-3">

    <TimelineRow
      title="Casting"
      date={batch.cast_date}
      done
    />

    <TimelineRow
      title="Demould"
      date={addDays(batch.cast_date,1)}
      done
    />

    <TimelineRow
      title="7 Day Test"
      date={addDays(batch.cast_date,7)}
      done={specimens.some(s=>s.target_age===7 && s.flexural_strength!=null)}
    />

    <TimelineRow
      title="28 Day Test"
      date={addDays(batch.cast_date,28)}
      done={specimens.some(s=>s.target_age===28 && s.flexural_strength!=null)}
    />

    <TimelineRow
      title="90 Day Test"
      date={addDays(batch.cast_date,90)}
      done={specimens.some(s=>s.target_age===90 && s.flexural_strength!=null)}
    />

  </div>

</div>

      {/* Specimens */}

      <div className="rounded-xl bg-white shadow">

        <div className="border-b p-5">

          <h2 className="text-xl font-semibold">
            Specimens
          </h2>

        </div>

        <table className="min-w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-4 py-3 text-left">
                ID
              </th>

              <th className="px-4 py-3 text-left">
                Age
              </th>

              <th className="px-4 py-3 text-left">
                Before
              </th>

              <th className="px-4 py-3 text-left">
                After
              </th>

              <th className="px-4 py-3 text-left">
                Strength
              </th>

            </tr>

          </thead>

          <tbody>

            {specimens.map((specimen) => (

              <tr
                key={specimen.id}
                className="cursor-pointer border-t hover:bg-slate-50"
              >

                <td className="px-4 py-3 font-medium">
                  {specimen.display_id}
                </td>

                <td className="px-4 py-3">
                  {specimen.target_age} Day
                </td>

                <td className="px-4 py-3">
                  {specimen.demould_weight ?? "-"}
                </td>

                <td className="px-4 py-3">
                  {specimen.pre_test_weight ?? "-"}
                </td>

                <td className="px-4 py-3">
                  {specimen.flexural_strength ?? "-"}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}


interface SummaryCardProps {
  title: string;
  value: string;
}

function SummaryCard({
  title,
  value,
}: SummaryCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">

      <div className="text-sm text-slate-500">
        {title}
      </div>

      <div className="mt-2 text-3xl font-bold">
        {value}
      </div>

    </div>
  );
}
