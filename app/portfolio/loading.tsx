export default function Loading() {
  return (
    <div className="flex flex-col flex-1 w-full overflow-x-clip">
      <div className="mx-auto px-5 sm:px-8">
        <div className="w-48 h-8 bg-gray-200 rounded-full animate-pulse mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-10 items-start">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="md:col-span-5 md:col-start-1">
              <div className="h-[330px] bg-gray-200 rounded-[24px] animate-pulse mb-4" />
              <div className="h-5 bg-gray-200 rounded animate-pulse mb-2" />
              <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}