import { EXTERNAL_API_CONFIG } from "@/lib/apiConfig";

export async function GET() {
  try {
    const fullUrl = `${EXTERNAL_API_CONFIG.BASE_URL}${EXTERNAL_API_CONFIG.ENDPOINTS.CENTERS}`;
    const response = await fetch(fullUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const centers = await response.json();
// console.log(courses,"courses")
    return Response.json(centers);
  } catch (error) {
    console.error("Error fetching courses:", error);
    return Response.json({ message: "Failed to fetch courses" }, { status: 500 });
  }
}
