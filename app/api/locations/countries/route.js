import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.COUNTRIES}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const countries = await response.json();

    return Response.json(countries);
  } catch (error) {
    console.error("Error fetching countries:", error);
    return Response.json({ message: "Failed to fetch countries" }, { status: 500 });
  }
}
