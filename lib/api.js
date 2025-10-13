// lib/api.js

export async function fetchCountries() {
    return fetchData("/api/locations/countries");
  }
  
  export async function fetchProvinces() {
    return fetchData("/api/locations/provinces");
  }
  
  export async function fetchDistricts() {
    return fetchData("/api/locations/districts");
  }
  
  export async function fetchTehsils() {
    return fetchData("/api/locations/tehsils");
  }
  
  // ✅ Generic fetch handler used by all
  async function fetchData(endpoint) {
    try {
      const res = await fetch(endpoint);
  
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to fetch ${endpoint}`);
      }
  
      const data = await res.json();
      return data // support both `{ data: [...] }` and plain arrays
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  }
  