// components/GifGrid.tsx
import { Gif } from "@/types/giphy";
import Image from "next/image";

interface GifGridProps {
  gifs: Gif[];
}

export default function GifGrid({ gifs }: GifGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {gifs.map((gif) => (
        <div
          key={gif.id}
          className="relative aspect-square overflow-hidden rounded-lg shadow-md"
        >
          <Image
            src={gif.images.fixed_height.url}
            alt={gif.title || "Giphy GIF"}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            // Performance: `fill` and `sizes` along with `next/image` ensures the browser
            // downloads the most appropriately sized image for the user's viewport, saving bandwidth.
          />
        </div>
      ))}
    </div>
  );
}
