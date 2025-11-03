// app/loading.tsx AND app/search/loading.tsx
// (The content can be the same for both)
import SkeletonGrid from "@/components/SkeletonGrid";

export default function Loading() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="h-10 bg-gray-700 rounded w-1/3 mb-8 animate-pulse"></div>
      <SkeletonGrid />
    </main>
  );
}
