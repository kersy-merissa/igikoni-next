import Link from "next/link";

type Props = { page: number; totalPages: number; q: string };

export default function Pagination({ page, totalPages, q }: Props) {
  const href = (n: number) => ({ pathname: "/recipes", query: { ...(q && { q }), page: n } });

  return (
    <nav aria-label="Pagination" className="mt-8 flex justify-between">
      {page > 1 ? <Link href={href(page - 1)} className="underline">← Previous</Link> : <span />}
      <span>Page {page} of {totalPages}</span>
      {page < totalPages ? <Link href={href(page + 1)} className="underline">Next →</Link> : <span />}
    </nav>
  );
}
