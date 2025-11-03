// components/SkeletonGrid.tsx
export default function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="relative aspect-square bg-gray-700 rounded-lg animate-pulse"
        />
      ))}
    </div>
  );
}
