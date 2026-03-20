export function PostSkeleton() {
  return (
    <div className="border rounded-lg p-4 bg-white animate-pulse">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-gray-200 rounded" />
        <div className="flex-1 space-y-2">
          <div className="flex gap-2">
            <div className="w-16 h-5 bg-gray-200 rounded-full" />
            <div className="w-20 h-5 bg-gray-200 rounded-full" />
          </div>
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-3 bg-gray-100 rounded w-1/4 mt-2" />
        </div>
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="border rounded-lg p-6 bg-white animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
      <div className="h-8 bg-gray-200 rounded w-1/4 mb-1" />
      <div className="h-3 bg-gray-100 rounded w-1/2" />
    </div>
  );
}
