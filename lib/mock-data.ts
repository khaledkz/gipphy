// lib/mock-data.ts
import { GiphyApiResponse } from "@/types/giphy";

// We create a realistic-looking mock response that conforms to our GiphyApiResponse type.
export const mockApiResponse: GiphyApiResponse = {
  data: Array.from({ length: 26 }).map((_, i) => ({
    id: `mock_id_${i}`,
    title: `A Funny Mock GIF ${i + 1}`,
    images: {
      fixed_height: {
        url: `https://picsum.photos/200/200?random=${i}`,
        width: "200",
        height: "200",
      },
    },
    user: {
      avatar_url: "https://picsum.photos/50/50?random=user",
      username: "mockuser",
      display_name: "Mock User",
    },
  })),
  pagination: {
    total_count: 1000,
    count: 24,
    offset: 0,
  },
};
