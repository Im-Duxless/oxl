export function SkeletonCard() {
  return (
    <div className="glass overflow-hidden rounded-[2rem]">
      <div className="skeleton h-48" />
      <div className="space-y-4 p-5">
        <div className="skeleton h-5 w-2/3 rounded-full" />
        <div className="skeleton h-10 w-full rounded-2xl" />
        <div className="skeleton h-4 w-4/5 rounded-full" />
        <div className="skeleton h-4 w-1/2 rounded-full" />
      </div>
    </div>
  )
}
