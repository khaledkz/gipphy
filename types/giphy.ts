// types/giphy.ts

// This represents a single GIF object from the Giphy API
export interface Gif {
  id: string;
  title: string;
  images: {
    fixed_height: {
      url: string;
      width: string;
      height: string;
    };
  };
  user?: {
    avatar_url: string;
    username: string;
    display_name: string;
  };
}

// This represents the structure of the API response for search/trending
export interface GiphyApiResponse {
  data: Gif[];
  pagination: {
    total_count: number;
    count: number;
    offset: number;
  };
}
