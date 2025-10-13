import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.DISTRICTS}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const districts = await response.json();
    return Response.json(districts);
  } catch (error) {
    console.error("Error fetching districts:", error);
    return Response.json({ message: "Failed to fetch districts" }, { status: 500 });
  }
}
