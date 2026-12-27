export default function Loading() {
  return (
    <div role="status" aria-label="Loading recipes">
      <div className="h-9 w-40 animate-pulse rounded bg-stone-200" />
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="aspect-[3/4] animate-pulse rounded-xl bg-stone-200" />
        ))}
      </ul>
    </div>
  );
}
