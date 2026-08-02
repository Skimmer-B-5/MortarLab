import type { BatchSchedule } from "./scheduleGenerator";

export interface LabTask {
  id: string;
  type:
    | "Casting"
    | "Unmould"
    | "7 Day Test"
    | "28 Day Test"
    | "90 Day Test";

  batchNumber: number;

  title: string;

  date: Date;

  priority: "High" | "Medium" | "Low";
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function getTodayTasks(
  schedule: BatchSchedule[],
  today = new Date()
): LabTask[] {
  const tasks: LabTask[] = [];

  for (const batch of schedule) {
    if (isSameDay(batch.castDate, today)) {
      tasks.push({
        id: `${batch.batchNumber}-cast`,
        batchNumber: batch.batchNumber,
        type: "Casting",
        title: `Cast Batch ${batch.batchNumber}`,
        date: batch.castDate,
        priority: "High",
      });
    }

    if (isSameDay(batch.unmouldDate, today)) {
      tasks.push({
        id: `${batch.batchNumber}-unmould`,
        batchNumber: batch.batchNumber,
        type: "Unmould",
        title: `Unmould Batch ${batch.batchNumber}`,
        date: batch.unmouldDate,
        priority: "High",
      });
    }

    if (isSameDay(batch.test7Date, today)) {
      tasks.push({
        id: `${batch.batchNumber}-7`,
        batchNumber: batch.batchNumber,
        type: "7 Day Test",
        title: `7-Day Test — Batch ${batch.batchNumber}`,
        date: batch.test7Date,
        priority: "Medium",
      });
    }

    if (isSameDay(batch.test28Date, today)) {
      tasks.push({
        id: `${batch.batchNumber}-28`,
        batchNumber: batch.batchNumber,
        type: "28 Day Test",
        title: `28-Day Test — Batch ${batch.batchNumber}`,
        date: batch.test28Date,
        priority: "Medium",
      });
    }

    if (isSameDay(batch.test90Date, today)) {
      tasks.push({
        id: `${batch.batchNumber}-90`,
        batchNumber: batch.batchNumber,
        type: "90 Day Test",
        title: `90-Day Test — Batch ${batch.batchNumber}`,
        date: batch.test90Date,
        priority: "Medium",
      });
    }
  }

  return tasks.sort((a, b) => {
    const order = {
      High: 0,
      Medium: 1,
      Low: 2,
    };

    return order[a.priority] - order[b.priority];
  });
}