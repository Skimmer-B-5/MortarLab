/* ==========================================
   USERS
========================================== */

export interface User {
  id: string;
  university_id: string;
  name: string;
  role: "Student" | "Guide";
  created_at?: string;
}

/* ==========================================
   CASTS (BATCHES)
========================================== */

export interface Cast {
  id: number;

  batch_number: number;

  cast_date: string;

  wc_ratio: number;

  rha_percentage: number;

  alcofine_percentage: number;

  notes?: string;

  status:
    | "Scheduled"
    | "Casting"
    | "Curing"
    | "Testing"
    | "Completed";

  created_by: string;

  created_at?: string;

  updated_at?: string;
}

/* ==========================================
   SPECIMENS
========================================== */

export interface Specimen {
  id: number;

  cast_id: number;

  display_id: string;

  prism_letter:
    | "A"
    | "B"
    | "C"
    | "D"
    | "E"
    | "F"
    | "G"
    | "H"
    | "I";

  target_age:
    | 7
    | 28
    | 90;

  unmould_date: string;

demould_weight: number | null;
pre_test_weight: number | null;

  flexural_strength?: number | null;

  tested_date?: string;

  remarks?: string;
}

/* ==========================================
   EVENTS
========================================== */

export interface Event {
  id: number;

  cast_id: number;

  type:
    | "Casting"
    | "Unmould"
    | "7 Day Test"
    | "28 Day Test"
    | "90 Day Test";

  event_date: string;

  completed: boolean;
}

/* ==========================================
   ACTIVITY LOG
========================================== */

export interface ActivityLog {
  id: number;

  user_id: string;

  action: string;

  table_name: string;

  record_id: string;

  old_value?: string;

  new_value?: string;

  created_at: string;
}