import type { Metadata } from "next";

export const metadata: Metadata = { title: "About", description: "About the Igikoni recipe site." };

export default function AboutPage() {
  return (
    <div className="max-w-prose leading-7">
      <h1 className="text-3xl font-bold">About Igikoni</h1>
      <p className="mt-4">Igikoni means kitchen. This site was built with Next.js for Week 12, Workshop 1.</p>
    </div>
  );
}
