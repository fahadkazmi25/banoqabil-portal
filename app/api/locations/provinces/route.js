import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";


export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.PROVINCES}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const provinces = await response.json();
    return Response.json(provinces);
  } catch (error) {
    console.error("Error fetching provinces:", error);
    return Response.json({ message: "Failed to fetch provinces" }, { status: 500 });
  }
}
