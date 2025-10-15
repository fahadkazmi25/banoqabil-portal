"use client";

import { fetchUniversity } from "../api";
import { useFetchData } from "./useFetchData";

export function useUniversities() {
  return useFetchData(fetchUniversity);
}
