"use client";

import { fetchStudyLevels } from "../api";
import { useFetchData } from "./useFetchData";

export function useStudyLevels() {
  return useFetchData(fetchStudyLevels);
}
