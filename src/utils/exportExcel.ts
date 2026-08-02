import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import type { Cast } from "../types/database";
import type { Specimen } from "../types/database";

interface ExportBatch {
    cast: Cast;
    specimens: Specimen[];
}

export function exportBatch(batch: ExportBatch) {

    const rows = batch.specimens.map((s) => ({

        "Specimen ID": s.display_id,

        "Age (Days)": s.target_age,

        "Before Cure Weight (g)": s.demould_weight,

        "After Cure Weight (g)": s.pre_test_weight,

        "Flexural Strength (MPa)": s.flexural_strength,

        Remarks: s.remarks

    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        `Batch ${batch.cast.batch_number}`
    );

    const excelBuffer = XLSX.write(workbook, {
        type: "array",
        bookType: "xlsx",
    });

    const blob = new Blob(
        [excelBuffer],
        {
            type:
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }
    );

    saveAs(
        blob,
        `Batch_${batch.cast.batch_number}.xlsx`
    );
}