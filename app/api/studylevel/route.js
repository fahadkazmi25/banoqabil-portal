import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.STUDYLEVELS}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const levels = await response.json();

    return Response.json(levels);
  } catch (error) {
    console.error("Error fetching levels:", error);
    return Response.json({ message: "Failed to fetch levels" }, { status: 500 });
  }
}
