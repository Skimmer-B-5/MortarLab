import type { Cast, Specimen } from "../types/database";
import {
  average,
  maximum,
  minimum,
  standardDeviation,
  coefficientOfVariation,
} from "./reportCalculator";

export interface AgeReport {
  age: 7 | 28 | 90;

  specimens: string[];

  strengths: number[];

  average: number;

  maximum: number;

  minimum: number;

  standardDeviation: number;

  coefficientOfVariation: number;
}

export interface BatchReport {
  batchNumber: number;

  castDate: string;

  wcRatio: number;

  rha: number;

  alcofine: number;

  sevenDay: AgeReport;

  twentyEightDay: AgeReport;

  ninetyDay: AgeReport;
}

function calculateAge(
  specimens: Specimen[],
  age: 7 | 28 | 90
): AgeReport {
  const group = specimens.filter(
    (s) => s.target_age === age
  );

  const strengths = group
    .map((s) => s.flexural_strength)
    .filter(
      (v): v is number =>
        v !== null && v !== undefined
    );

  return {
    age,

    specimens: group.map((g) => g.display_id),

    strengths,

    average: average(strengths),

    maximum: maximum(strengths),

    minimum: minimum(strengths),

    standardDeviation:
      standardDeviation(strengths),

    coefficientOfVariation:
      coefficientOfVariation(strengths),
  };
}

export function generateBatchReport(
  cast: Cast,
  specimens: Specimen[]
): BatchReport {
  return {
    batchNumber: cast.batch_number,

    castDate: cast.cast_date,

    wcRatio: cast.wc_ratio,

    rha: cast.rha_percentage,

    alcofine: cast.alcofine_percentage,

    sevenDay: calculateAge(specimens, 7),

    twentyEightDay: calculateAge(
      specimens,
      28
    ),

    ninetyDay: calculateAge(
      specimens,
      90
    ),
  };
}