"use client"; // error boundaries must be Client Components

export default function RecipesError({ retry }: { error: Error; retry: () => void }) {
  return (
    <div role="alert">
      <h1 className="text-2xl font-bold">Could not load recipes</h1>
      {/* retry() fetches and renders again (the notes call it reset) */}
      <button type="button" onClick={() => retry()} className="mt-4 rounded border border-stone-500 px-4 py-2">
        Try again
      </button>
    </div>
  );
}
