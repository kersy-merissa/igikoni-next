import Image from "next/image";
import Link from "next/link";
import type { RecipeSummary } from "@/lib/types";
import FavouriteButton from "./FavouriteButton";
import StarRating from "./StarRating";

export default function RecipeCard({ recipe }: { recipe: RecipeSummary }) {
  return (
    <article className="relative overflow-hidden rounded-xl border border-stone-200">
      <Image src={recipe.image} alt="" width={400} height={400} sizes="(max-width: 640px) 100vw, 320px" className="aspect-square w-full object-cover" />
      <div className="absolute right-2 top-2">
        <FavouriteButton id={recipe.id} name={recipe.name} />
      </div>
      <div className="p-4">
        <h2 className="font-bold">
          <Link href={`/recipes/${recipe.id}`} className="hover:underline">{recipe.name}</Link>
        </h2>
        <p className="text-sm text-stone-600">
          {recipe.cuisine} · {recipe.difficulty} · cooks in {recipe.cookTimeMinutes} min
        </p>
        <StarRating rating={recipe.rating} />
      </div>
    </article>
  );
}
