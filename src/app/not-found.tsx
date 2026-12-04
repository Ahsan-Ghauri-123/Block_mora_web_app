import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-muted">That address is not part of this site.</p>
      <Link href="/" className="mt-6 inline-block font-bold text-accent underline">
        Back to BlockMora
      </Link>
    </section>
  );
}
