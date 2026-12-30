export default function Loading() {
  return (
    <div className="flex flex-col flex-1 w-full overflow-x-clip">
      <div className="w-full h-[440px] bg-[--card] rounded-3xl animate-pulse" />
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-[--card] rounded-2xl p-9 animate-pulse min-h-[320px]" />
        ))}
      </div>
    </div>
  );
}