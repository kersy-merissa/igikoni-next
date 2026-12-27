"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";

const EMPTY: number[] = [];

export default function FavouriteButton({ id, name }: { id: number; name: string }) {
  const [favourites, setFavourites] = useLocalStorage<number[]>("favourites", EMPTY);
  const saved = favourites.includes(id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Favourite ${name}`}
      onClick={() => setFavourites(saved ? favourites.filter((x) => x !== id) : [...favourites, id])}
      className="rounded-full border border-stone-400 bg-white px-3 py-1 text-xl text-red-700"
    >
      {saved ? "♥" : "♡"}
    </button>
  );
}
