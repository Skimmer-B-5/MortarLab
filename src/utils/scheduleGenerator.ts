export interface MixDesign {
  rha: number;
  alcofine: number;
}

export interface BatchSchedule {
  batchNumber: number;
  castDate: Date;
  wcRatio: number;
  mix: MixDesign;

  unmouldDate: Date;
  test7Date: Date;
  test28Date: Date;
  test90Date: Date;
}

interface GenerateOptions {
  startBatch: number;
  startDate: Date;

  castingDays: number[];
  // Sunday=0 ... Saturday=6
  // Example:
  // Wednesday & Thursday = [3,4]

  wcRatio: number;

  mixes: MixDesign[];
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function nextCastingDate(
  current: Date,
  allowedDays: number[]
) {
  const date = new Date(current);

  while (!allowedDays.includes(date.getDay())) {
    date.setDate(date.getDate() + 1);
  }

  return date;
}

export function generateSchedule({
  startBatch,
  startDate,
  castingDays,
  wcRatio,
  mixes,
}: GenerateOptions): BatchSchedule[] {
  const schedule: BatchSchedule[] = [];

  let currentDate = new Date(startDate);

  for (let i = 0; i < mixes.length; i++) {
    currentDate = nextCastingDate(
      currentDate,
      castingDays
    );

    schedule.push({
      batchNumber: startBatch + i,

      castDate: new Date(currentDate),

      wcRatio,

      mix: mixes[i],

      unmouldDate: addDays(currentDate, 1),

      test7Date: addDays(currentDate, 7),

      test28Date: addDays(currentDate, 28),

      test90Date: addDays(currentDate, 90),
    });

    currentDate = addDays(currentDate, 1);
  }

  return schedule;
}