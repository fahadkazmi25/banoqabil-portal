"use client";
import { fetchCountries } from "../api";
import { useFetchData } from "./useFetchData";

export function useCountries() {
  return useFetchData(fetchCountries);
}
