// app/page.tsx
import GifGrid from "@/components/GifGrid";
import { fetchTrendingGifs } from "@/lib/giphy";

export default async function HomePage() {
  // This happens on the server! No client-side JS bundle increase.
  const initialGifs = await fetchTrendingGifs();

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-white">
        Trending GIFs
      </h1>
      <GifGrid gifs={initialGifs.data} />
    </main>
  );
}
