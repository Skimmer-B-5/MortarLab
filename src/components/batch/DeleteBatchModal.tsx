import { useState } from "react";
import { X } from "lucide-react";
import type { Cast } from "../../types/database";

interface Props {
  open: boolean;
  batch: Cast | null;
  onClose: () => void;
  onDelete: () => void;
}

export default function DeleteBatchModal({
  open,
  batch,
  onClose,
  onDelete,
}: Props) {

  const [text,setText]=useState("");

  if(!open || !batch) return null;

  return(

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

<div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">

<div className="flex items-center justify-between border-b p-6">

<h2 className="text-2xl font-bold text-red-600">

Delete Batch #{batch.batch_number}

</h2>

<button onClick={onClose}>

<X/>

</button>

</div>

<div className="space-y-5 p-6">

<p>

Deleting this batch will permanently remove

</p>

<ul className="list-disc pl-6">

<li>Batch Details</li>

<li>Specimens</li>

<li>Calendar Events</li>

<li>Test Results</li>

<li>Activity History</li>

</ul>

<p className="font-medium">

Type <strong>DELETE</strong> to continue.

</p>

<input

value={text}

onChange={(e)=>setText(e.target.value)}

className="w-full rounded-lg border p-3"

/>

</div>

<div className="flex justify-end gap-3 border-t p-5">

<button

onClick={onClose}

className="rounded-lg border px-5 py-2"

>

Cancel

</button>

<button

disabled={text!=="DELETE"}

onClick={onDelete}

className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"

>

Delete Forever

</button>

</div>

</div>

</div>

);

}