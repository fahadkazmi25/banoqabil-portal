"use client";

import { fetchCourses } from "../api";
import { useFetchData } from "./useFetchData";

export function useCourses() {
  return useFetchData(fetchCourses);
}
