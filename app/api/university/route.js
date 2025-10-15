import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.UNIVERSITIES}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const universities = await response.json();

    return Response.json(universities);
  } catch (error) {
    console.error("Error fetching universities:", error);
    return Response.json({ message: "Failed to fetch universities" }, { status: 500 });
  }
}
