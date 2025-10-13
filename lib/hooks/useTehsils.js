"use client";

import { fetchTehsils } from "../api";
import { useFetchData } from "./useFetchData";

export function useTehsils() {
  return useFetchData(fetchTehsils);
}
