import "server-only";
import type { Paginated, Recipe, RecipeSummary } from "./types";

const BASE = "https://dummyjson.com/recipes";
const SUMMARY_FIELDS = "name,image,cuisine,difficulty,rating,cookTimeMinutes";
export const PAGE_SIZE = 12;

async function get<T>(url: string, revalidate = 3600): Promise<T> {
  const res = await fetch(url, { next: { revalidate } });
  if (!res.ok) throw new Error(`Recipes API error (${res.status})`);
  return res.json() as Promise<T>;
}

export async function getRecipes({
  q,
  page = 1,
}: { q?: string; page?: number } = {}): Promise<Paginated<RecipeSummary>> {
  const skip = (page - 1) * PAGE_SIZE;
  const url = q
    ? `${BASE}/search?q=${encodeURIComponent(q)}&limit=${PAGE_SIZE}&skip=${skip}&select=${SUMMARY_FIELDS}`
    : `${BASE}?limit=${PAGE_SIZE}&skip=${skip}&select=${SUMMARY_FIELDS}`;
  const data = await get<{ recipes: RecipeSummary[]; total: number }>(url);
  return { items: data.recipes, total: data.total, page, pageSize: PAGE_SIZE };
}

export async function getRecipe(id: string): Promise<Recipe | null> {
  if (!/^\d+$/.test(id)) return null; // ids are numbers only
  const res = await fetch(`${BASE}/${id}`, { next: { revalidate: 3600 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Recipes API error (${res.status})`);
  return res.json();
}

export async function getTopRated(count: number) {
  // limit=0 asks DummyJSON for every recipe
  const data = await get<{ recipes: RecipeSummary[] }>(`${BASE}?limit=0&select=${SUMMARY_FIELDS}`);
  return data.recipes.toSorted((a, b) => b.rating - a.rating).slice(0, count);
}

export const getTags = () => get<string[]>(`${BASE}/tags`, 86400);

export const getByTag = (tag: string) =>
  get<{ recipes: RecipeSummary[] }>(`${BASE}/tag/${encodeURIComponent(tag)}`).then((d) => d.recipes);

export const getByMealType = (type: string) =>
  get<{ recipes: RecipeSummary[] }>(`${BASE}/meal-type/${encodeURIComponent(type)}`).then((d) => d.recipes);
