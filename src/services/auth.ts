import type { User } from "../types/database";

const STORAGE_KEY = "mortarlab-user";

/*
 * Temporary authentication service.
 * Later this will be replaced with Supabase.
 */

const USERS: User[] = [
  {
    id: "1",
    university_id: "TOC23CE003",
    name: "Beas",
    role: "Student",
  },
  {
    id: "2",
    university_id: "TOC23CE007",
    name: "Jerom",
    role: "Student",
  },
  {
    id: "3",
    university_id: "TOC23CE008",
    name: "Krishna",
    role: "Student",
  },
  {
    id: "4",
    university_id: "SANGEETHA",
    name: "Sangeetha",
    role: "Guide",
  },
];

export function login(universityId: string): User | null {
  const id = universityId.trim().toUpperCase();

  const user = USERS.find(
    (u) => u.university_id === id
  );

  if (!user) return null;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(user)
  );

  return user;
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return null;

  return JSON.parse(data);
}

export function isLoggedIn() {
  return getCurrentUser() !== null;
}

export function getAllUsers() {
  return USERS;
}