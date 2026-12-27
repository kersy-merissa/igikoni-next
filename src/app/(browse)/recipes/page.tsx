import type { Metadata } from "next";
import Pagination from "@/components/Pagination";
import RecipeGrid from "@/components/RecipeGrid";
import SearchBox from "@/components/SearchBox";
import { getRecipes } from "@/lib/recipes";

export const metadata: Metadata = { title: "Recipes", description: "Browse and search all recipes." };

export default async function RecipesPage({ searchParams }: PageProps<"/recipes">) {
  const params = await searchParams; // reading this makes the route dynamic
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const page = Math.max(1, Math.trunc(Number(params.page)) || 1);

  const { items, total, pageSize } = await getRecipes({ q, page });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const first = items.length ? (page - 1) * pageSize + 1 : 0;
  const last = items.length ? first + items.length - 1 : 0;

  return (
    <>
      <h1 className="text-3xl font-bold">Recipes</h1>
      <SearchBox defaultValue={q} />
      <p className="mt-4 text-sm">Showing {`${first}–${last} of ${total}`}</p>
      <RecipeGrid recipes={items} />
      <Pagination page={page} totalPages={totalPages} q={q} />
    </>
  );
}
