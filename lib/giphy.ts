// lib/giphy.ts
import { GiphyApiResponse } from "@/types/giphy";
import { mockApiResponse } from "./mock-data"; // Import the mock data

const API_KEY = process.env.GIPHY_API_KEY;
const BASE_URL = "https://api.giphy.com/v1/gifs";

// Helper function to simulate a network delay.
// This makes our loading skeleton appear, so we can still test our loading UI.
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchGifs(
  endpoint: string,
  queryParams: string
): Promise<GiphyApiResponse> {
  // === THE MAGIC SWITCH ===
  // If the environment variable is set to true, return mock data.
  console.log("called");
  if (process.env.USE_MOCK_DATA === "true") {
    console.warn(
      "🚧 Using mock data. To use the real API, set USE_MOCK_DATA to false in .env.local"
    );
    await sleep(500); // Simulate a 500ms network delay
    return mockApiResponse;
  }
  // =========================

  // If we are not in mock mode, proceed with the real API call.
  if (!API_KEY) {
    throw new Error(
      "GIPHY_API_KEY is not defined in your environment variables."
    );
  }

  try {
    const res = await fetch(
      `${BASE_URL}/${endpoint}?api_key=${API_KEY}&${queryParams}`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch GIFs from Giphy API");
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return { data: [], pagination: { total_count: 0, count: 0, offset: 0 } };
  }
}

// The rest of the file remains exactly the same!
export async function fetchTrendingGifs(
  offset: number = 0,
  limit: number = 24
) {
  return fetchGifs("trending", `limit=${limit}&offset=${offset}&rating=g`);
}

export async function fetchGifsByQuery(
  query: string,
  offset: number = 0,
  limit: number = 24
) {
  const encodedQuery = encodeURIComponent(query);
  return fetchGifs(
    "search",
    `q=${encodedQuery}&limit=${limit}&offset=${offset}&rating=g&lang=en`
  );
}
