// app/search/page.tsx

import GifGrid from "@/components/GifGrid";
import { fetchGifsByQuery } from "@/lib/giphy";
import { headers } from "next/headers"; // Using the most reliable method to force dynamic rendering

interface SearchPageProps {
  searchParams: {
    q?: string;
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  // This programmatic call is the most reliable way to ensure
  // the page is rendered dynamically and searchParams is available.
  headers();

  const query = searchParams.q;

  console.log(`[SearchPage] Rendering for query: "${query}"`);

  if (!query) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center py-10">
          <p className="text-white text-lg">
            Please use the search bar to find some amazing GIFs!
          </p>
        </div>
      </main>
    );
  }

  // Fetch the data. The `searchResults` object will contain the `data` array
  // with the correct shape that GifGrid expects.
  const searchResults = await fetchGifsByQuery(query);

  console.log(
    `[SearchPage] Received ${searchResults.data.length} results from the fetch function.`
  );

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-white">
        Results for: <span className="text-teal-400">{query}</span>
      </h1>

      {/* 
        We pass the raw `searchResults.data` directly to GifGrid.
        NO .map() transformation is needed because GifGrid knows how
        to handle the original data structure.
      */}
      {searchResults.data && searchResults.data.length > 0 ? (
        <GifGrid gifs={searchResults.data} />
      ) : (
        <p className="text-white text-lg text-center">
          Sorry, we couldn't find any GIFs for "{query}". Try another search!
        </p>
      )}
    </main>
  );
}
