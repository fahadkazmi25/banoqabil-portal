"use client";
import { fetchCenters } from "../api";
import { useFetchData } from "./useFetchData";

export function useCenters() {
  return useFetchData(fetchCenters);
}
