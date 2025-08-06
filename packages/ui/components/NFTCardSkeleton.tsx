export function NFTCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md animate-pulse">
      <div className="w-full h-64 bg-gray-300 dark:bg-gray-700"></div>

      <div className="p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
        </div>

        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>

        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
      </div>
    </div>
  );
}
