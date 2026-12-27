import type { Metadata } from "next";
import FavouritesList from "@/components/FavouritesList";

export const metadata: Metadata = { title: "Favourites", description: "Your saved recipes." };

export default function FavouritesPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Favourites</h1>
      <FavouritesList />
    </>
  );
}
