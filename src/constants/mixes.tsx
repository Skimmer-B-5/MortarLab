export interface MixOption {
  id: string;
  name: string;
  rha: number;
  alcofine: number;
}

export const MIX_OPTIONS: MixOption[] = [
  {
    id: "CONTROL",
    name: "Control (0% RHA, 0% Alcofine)",
    rha: 0,
    alcofine: 0,
  },
  {
    id: "R5A5",
    name: "5% RHA + 5% Alcofine",
    rha: 5,
    alcofine: 5,
  },
  {
    id: "R10A5",
    name: "10% RHA + 5% Alcofine",
    rha: 10,
    alcofine: 5,
  },
  {
    id: "R5A10",
    name: "5% RHA + 10% Alcofine",
    rha: 5,
    alcofine: 10,
  },
  {
    id: "R10A10",
    name: "10% RHA + 10% Alcofine",
    rha: 10,
    alcofine: 10,
  },
  {
    id: "R15A10",
    name: "15% RHA + 10% Alcofine",
    rha: 15,
    alcofine: 10,
  },
  {
    id: "R10A15",
    name: "10% RHA + 15% Alcofine",
    rha: 10,
    alcofine: 15,
  },
  {
    id: "R20A5",
    name: "20% RHA + 5% Alcofine",
    rha: 20,
    alcofine: 5,
  },
  {
    id: "R5A20",
    name: "5% RHA + 20% Alcofine",
    rha: 5,
    alcofine: 20,
  },
];