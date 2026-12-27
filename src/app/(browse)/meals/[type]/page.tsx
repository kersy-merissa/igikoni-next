import type { Metadata } from "next";
import RecipeGrid from "@/components/RecipeGrid";
import { getByMealType } from "@/lib/recipes";

export async function generateMetadata({ params }: PageProps<"/meals/[type]">): Promise<Metadata> {
  const type = decodeURIComponent((await params).type);
  return { title: `${type} recipes`, description: `Recipes for ${type}.` };
}

export default async function MealPage({ params }: PageProps<"/meals/[type]">) {
  const type = decodeURIComponent((await params).type);
  const recipes = await getByMealType(type);

  return (
    <>
      <h1 className="text-3xl font-bold capitalize">{type} recipes</h1>
      <RecipeGrid recipes={recipes} />
    </>
  );
}
