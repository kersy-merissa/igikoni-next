import type { Metadata } from "next";
import RecipeGrid from "@/components/RecipeGrid";
import { getByTag } from "@/lib/recipes";

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const tag = decodeURIComponent((await params).tag);
  return { title: `${tag} recipes`, description: `Recipes tagged ${tag}.` };
}

export default async function TagPage({ params }: PageProps<"/tags/[tag]">) {
  const tag = decodeURIComponent((await params).tag);
  const recipes = await getByTag(tag);

  return (
    <>
      <h1 className="text-3xl font-bold capitalize">{tag} recipes</h1>
      <RecipeGrid recipes={recipes} />
    </>
  );
}
