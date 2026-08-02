export interface Mix {
  rha: number;
  alcofine: number;
  wcRatio: number;
}

const REQUIRED: Mix[] = [
  { rha: 0, alcofine: 0, wcRatio: 0.50 },

  { rha: 5, alcofine: 5, wcRatio: 0.50 },
  { rha: 10, alcofine: 5, wcRatio: 0.50 },
  { rha: 5, alcofine: 10, wcRatio: 0.50 },
  { rha: 10, alcofine: 10, wcRatio: 0.50 },
  { rha: 15, alcofine: 10, wcRatio: 0.50 },
  { rha: 10, alcofine: 15, wcRatio: 0.50 },
  { rha: 20, alcofine: 5, wcRatio: 0.50 },
  { rha: 5, alcofine: 20, wcRatio: 0.50 },

  { rha: 0, alcofine: 0, wcRatio: 0.45 },

  { rha: 5, alcofine: 5, wcRatio: 0.45 },
  { rha: 10, alcofine: 5, wcRatio: 0.45 },
  { rha: 5, alcofine: 10, wcRatio: 0.45 },
  { rha: 10, alcofine: 10, wcRatio: 0.45 },
  { rha: 15, alcofine: 10, wcRatio: 0.45 },
  { rha: 10, alcofine: 15, wcRatio: 0.45 },
  { rha: 20, alcofine: 5, wcRatio: 0.45 },
  { rha: 5, alcofine: 20, wcRatio: 0.45 },
];

export function remainingMixes(completed: Mix[]) {
  return REQUIRED.filter(
    (required) =>
      !completed.some(
        (mix) =>
          mix.rha === required.rha &&
          mix.alcofine === required.alcofine &&
          mix.wcRatio === required.wcRatio
      )
  );
}