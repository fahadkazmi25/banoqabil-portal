"use client";

import { fetchDistricts } from "../api";
import { useFetchData } from "./useFetchData";

export function useDistricts() {
  return useFetchData(fetchDistricts);
}
