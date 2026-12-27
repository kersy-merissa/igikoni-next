"use client";

import { useState } from "react";

export default function ServingsCalculator({ base, ingredients }: { base: number; ingredients: string[] }) {
  const [servings, setServings] = useState(base);
  const multiplier = Math.round((servings / base) * 100) / 100;
  const button = "h-8 w-8 rounded border border-stone-500 disabled:opacity-40";

  return (
    <section aria-labelledby="ingredients">
      <h2 id="ingredients" className="text-2xl font-bold">Ingredients</h2>
      <div className="my-3 flex items-center gap-3">
        <button type="button" className={button} aria-label="Fewer servings" disabled={servings <= 1} onClick={() => setServings(servings - 1)}>−</button>
        <span aria-live="polite">for {servings} servings</span>
        <button type="button" className={button} aria-label="More servings" onClick={() => setServings(servings + 1)}>+</button>
        {multiplier !== 1 && <span className="rounded bg-orange-100 px-2 py-1 text-sm font-bold">×{multiplier}</span>}
      </div>
      <ul className="list-disc pl-6">
        {ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
