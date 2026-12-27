"use client";

import { useRouter } from "next/navigation";

export default function SearchBox({ defaultValue }: { defaultValue: string }) {
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    router.push(q ? `/recipes?q=${encodeURIComponent(q)}` : "/recipes");
  }

  return (
    <form action="/recipes" onSubmit={handleSubmit} role="search" className="mt-4 flex gap-2">
      <label htmlFor="q" className="sr-only">Search recipes</label>
      <input key={defaultValue} id="q" name="q" type="search" defaultValue={defaultValue} placeholder="Search, e.g. pasta" className="min-w-0 flex-1 rounded border border-stone-500 px-3 py-2" />
      <button type="submit" className="rounded bg-orange-800 px-4 py-2 font-semibold text-white">Search</button>
    </form>
  );
}
