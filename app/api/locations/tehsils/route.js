import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.TEHSILS}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const tehsils = await response.json();
    return Response.json(tehsils);
  } catch (error) {
    console.error("Error fetching tehsils:", error);
    return Response.json({ message: "Failed to fetch tehsils" }, { status: 500 });
  }
}
