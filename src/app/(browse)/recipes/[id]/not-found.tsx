import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold">This recipe doesn&apos;t exist</h1>
      <Link href="/recipes" className="mt-4 inline-block underline">Back to recipes</Link>
    </>
  );
}
