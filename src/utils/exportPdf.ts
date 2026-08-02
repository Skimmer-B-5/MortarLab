import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { BatchReport } from "./generateReport";

export function exportBatchPdf(
  report: BatchReport
) {
  const pdf = new jsPDF();

  pdf.setFontSize(18);
  pdf.text(
    `Mortar Flexural Strength Report`,
    14,
    18
  );

  pdf.setFontSize(12);

  pdf.text(
    `Batch : ${report.batchNumber}`,
    14,
    30
  );

  pdf.text(
    `Cast Date : ${report.castDate}`,
    14,
    38
  );

  pdf.text(
    `Mix : ${report.rha}% RHA + ${report.alcofine}% Alcofine`,
    14,
    46
  );

  pdf.text(
    `w/c Ratio : ${report.wcRatio}`,
    14,
    54
  );

  const sections = [
    report.sevenDay,
    report.twentyEightDay,
    report.ninetyDay,
  ];

  let y = 65;

  sections.forEach((section) => {
    autoTable(pdf, {
      startY: y,

      head: [[`${section.age}-Day Results`, "Value"]],

      body: [
        [
          "Specimens",
          section.specimens.join(", "),
        ],
        [
          "Average",
          section.average.toFixed(2),
        ],
        [
          "Maximum",
          section.maximum.toFixed(2),
        ],
        [
          "Minimum",
          section.minimum.toFixed(2),
        ],
        [
          "Std. Dev.",
          section.standardDeviation.toFixed(3),
        ],
        [
          "CV %",
          section.coefficientOfVariation.toFixed(
            2
          ),
        ],
      ],
    });

    y = (pdf as any).lastAutoTable.finalY + 10;
  });

  pdf.save(
    `Batch_${report.batchNumber}_Report.pdf`
  );
}