import Link from "next/link";
import { getTags } from "@/lib/recipes";

const MEALS = ["breakfast", "lunch", "dinner", "snack", "dessert"];
const chip = "block whitespace-nowrap rounded-full border border-stone-300 px-3 py-1 text-sm capitalize hover:bg-orange-100";

export default async function BrowseLayout({ children }: { children: React.ReactNode }) {
  const tags = await getTags().catch(() => []);

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <aside className="min-w-0 lg:w-48 lg:shrink-0">
        <nav aria-label="Meal types">
          <h2 className="mb-2 font-bold">Meals</h2>
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-wrap">
            {MEALS.map((meal) => (
              <li key={meal}>
                <Link href={`/meals/${meal}`} className={chip}>{meal}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Tags" className="mt-4">
          <h2 className="mb-2 font-bold">Tags</h2>
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-wrap">
            {tags.map((tag) => (
              <li key={tag}>
                <Link href={`/tags/${encodeURIComponent(tag)}`} className={chip}>{tag}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
