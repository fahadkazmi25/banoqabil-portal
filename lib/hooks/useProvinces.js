"use client";

import { fetchProvinces } from "../api";
import { useFetchData } from "./useFetchData";

export function useProvinces() {
  return useFetchData(fetchProvinces);
}
