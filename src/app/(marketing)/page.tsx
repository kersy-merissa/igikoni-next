import Link from "next/link";
import RecipeGrid from "@/components/RecipeGrid";
import { getTopRated } from "@/lib/recipes";

export default async function HomePage() {
  const recipes = await getTopRated(6);

  return (
    <>
      <section className="rounded-2xl bg-orange-100 px-6 py-12 text-center">
        <h1 className="text-4xl font-bold">Welcome to Igikoni</h1>
        <p className="mt-3">Find something good to cook today.</p>
        <Link href="/recipes" className="mt-6 inline-block rounded bg-orange-800 px-5 py-2 font-semibold text-white">
          See all recipes
        </Link>
      </section>
      <h2 className="mt-10 text-2xl font-bold">Top rated</h2>
      <RecipeGrid recipes={recipes} />
    </>
  );
}
