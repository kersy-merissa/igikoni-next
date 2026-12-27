import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FavouriteButton from "@/components/FavouriteButton";
import ServingsCalculator from "@/components/ServingsCalculator";
import StarRating from "@/components/StarRating";
import { getRecipe, getRecipes } from "@/lib/recipes";

// pre-render the first 30 recipes at build time
export async function generateStaticParams() {
  const pages = await Promise.all([1, 2, 3].map((page) => getRecipes({ page })));
  return pages
    .flatMap((p) => p.items)
    .slice(0, 30)
    .map((recipe) => ({ id: String(recipe.id) }));
}

export async function generateMetadata({ params }: PageProps<"/recipes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) return { title: "Recipe not found" };

  const article = recipe.difficulty === "Easy" ? "An" : "A";
  const description = `${article} ${recipe.difficulty} ${recipe.cuisine} recipe ready in ${recipe.prepTimeMinutes + recipe.cookTimeMinutes} minutes`;
  return {
    title: recipe.name,
    description,
    openGraph: { title: recipe.name, description, images: [recipe.image] },
  };
}

export default async function RecipePage({ params }: PageProps<"/recipes/[id]">) {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) notFound();

  return (
    <article>
      <header className="flex flex-col gap-6 sm:flex-row">
        <Image src={recipe.image} alt={recipe.name} width={320} height={320} preload className="h-auto w-full rounded-xl sm:w-80" />
        <div>
          <h1 className="text-3xl font-bold">{recipe.name}</h1>
          <p className="my-2"><StarRating rating={recipe.rating} /></p>
          <p>Prep {recipe.prepTimeMinutes} min · Cook {recipe.cookTimeMinutes} min</p>
          <p className="mb-3">{recipe.difficulty} · {recipe.cuisine} · {recipe.caloriesPerServing} calories per serving</p>
          <FavouriteButton id={recipe.id} name={recipe.name} />
        </div>
      </header>

      <div className="mt-8">
        <ServingsCalculator key={recipe.id} base={recipe.servings} ingredients={recipe.ingredients} />
      </div>

      <h2 className="mt-8 text-2xl font-bold">Instructions</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        {recipe.instructions.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-3">
        {recipe.tags.map((tag) => (
          <li key={tag}>
            <Link href={`/tags/${encodeURIComponent(tag)}`} className="underline">#{tag}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
