import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold">404: page not found</h1>
      <Link href="/" className="mt-4 inline-block underline">Go home</Link>
    </>
  );
}
