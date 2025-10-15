import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function POST(request) {
  try {
    // Get the FormData from the request
    const formData = await request.formData();
    // console.log(formData,"inside formdata")
    // Construct the full URL
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.FORMSUBMISSION}`;
    
    // Forward the FormData to external API
    const response = await fetch(fullUrl, {
      method: "POST",
      body: formData,
      // Don't set Content-Type header - fetch will set it automatically with boundary
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.log(errorData.message,"message")
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    return Response.json(result, { status: 200 });
  } catch (error) {
    console.error("Error submitting student application:", error);
    return Response.json(
      { message: error.message || "Failed to submit application" },
      { status: 500 }
    );
  }
}