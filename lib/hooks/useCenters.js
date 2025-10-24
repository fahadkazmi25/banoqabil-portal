"use client";
import { fetchCenters } from "../api";
import { useFetchData } from "./useFetchData";

export function useCountries() {
  return useFetchData(fetchCenters);
}
