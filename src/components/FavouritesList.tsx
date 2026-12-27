"use client";

import { useEffect, useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { RecipeSummary } from "@/lib/types";
import RecipeGrid from "./RecipeGrid";

const EMPTY: number[] = [];

export default function FavouritesList() {
  const [ids] = useLocalStorage<number[]>("favourites", EMPTY);
  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      ids.map(async (id) => {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!res.ok) throw new Error("Request failed");
        return (await res.json()) as RecipeSummary;
      }),
    ).then(
      (data) => {
        if (cancelled) return;
        setRecipes(data);
        setFailed(false);
      },
      () => {
        if (!cancelled) setFailed(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [ids]);

  if (ids.length === 0) return <p className="mt-6">No favourites yet. Press ♡ on a recipe.</p>;
  if (failed) return <p role="alert" className="mt-6">Could not load your favourites.</p>;

  const visible = recipes.filter((recipe) => ids.includes(recipe.id));
  if (visible.length === 0) return <p role="status" className="mt-6">Loading…</p>;

  return <RecipeGrid recipes={visible} />;
}
