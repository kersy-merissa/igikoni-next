export default function StarRating({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-label={`Rated ${rating} out of 5`} role="img">
      <span aria-hidden="true" className="text-amber-600">{"★".repeat(full)}{"☆".repeat(5 - full)}</span>
      <span aria-hidden="true"> {rating}</span>
    </span>
  );
}
