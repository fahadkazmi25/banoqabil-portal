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
  export async function fetchCourses() {
    return fetchData("/api/courses");
  }
  export async function fetchStudyLevels() {
    return fetchData("/api/studylevel");
  }
  export async function fetchUniversity() {
    return fetchData("/api/university");
  }
  export async function fetchCenters() {
    return fetchData("/api/centers");
  }
  // export async function submitStudentApplication(formData) {
  //   return postFormData("/api/students", formData);
  // }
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
  
  async function postFormData(endpoint, formData) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: formData,
        // Don't set Content-Type - browser will set it with correct boundary
      });
  
      // ✅ Read the response body ONLY ONCE
      const data = await res.json();
      
      // Log the data after reading it
      // console.log(data, "response");
  
      // Check if response was successful
      if (!res.ok) {
        throw new Error(data.message || data.error || `Failed to post to ${endpoint}`);
      }
  
      return data;
    } catch (error) {
      console.error(`Error posting to ${endpoint}:`, error);
      throw error;
    }
  }
  
  export async function submitStudentApplication(formData) {
    return postFormData("/api/students", formData);
  }