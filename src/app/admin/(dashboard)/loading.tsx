export default function Loading() {
  return (
    <div aria-busy className="space-y-6">
      <div className="h-9 w-56 animate-pulse rounded-sm bg-surface" />
      <div className="h-4 w-80 animate-pulse rounded-sm bg-surface" />
      <div className="mt-10 h-64 animate-pulse rounded-sm bg-surface" />
    </div>
  );
}
