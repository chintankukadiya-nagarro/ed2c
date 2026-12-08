import { useMemo, useState } from "react";
import { Link } from "react-router";

import { brandNameFromMatches, useBrand } from "~/lib/brand";
import { faqCategories } from "~/lib/content";
import { formatPageTitle } from "~/lib/storefront-shop";

import type { Route } from "./+types/faqs";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: formatPageTitle("FAQs", brandNameFromMatches(matches)) }];
}

export default function Faqs() {
  const brand = useBrand();
  const [query, setQuery] = useState("");
  const t = (text: string) => text.replaceAll("{brand}", brand.name);

  const categories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqCategories;
    return faqCategories
      .map((c) => ({ ...c, items: c.items.filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(q)) }))
      .filter((c) => c.items.length > 0);
  }, [query]);

  return (
    <main id="main-content" tabIndex={-1} className="max-w-page px-margin mx-auto w-full flex-1 py-16">
      <header className="mb-10 max-w-2xl">
        <h1 className="type-display">Frequently asked questions</h1>
        <p className="text-on-surface-secondary mt-4">Quick answers about orders, returns, products and membership.</p>
        <form role="search" className="mt-6" onSubmit={(e) => e.preventDefault()}>
          <label className="sr-only" htmlFor="faq-search">Search FAQs</label>
          <input
            id="faq-search"
            type="search"
            placeholder="Search FAQs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-border min-h-11 w-full border bg-transparent px-4 text-sm"
          />
        </form>
      </header>

      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <nav aria-label="FAQ topics" className="md:sticky md:top-24 md:self-start">
          <ul role="list" className="grid gap-1 text-sm">
            {faqCategories.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="inline-flex min-h-8 items-center no-underline hover:underline">{c.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid max-w-3xl gap-12" aria-live="polite">
          {categories.length === 0 ? <p className="text-on-surface-secondary text-sm">No questions match “{query}”.</p> : null}
          {categories.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="scroll-mt-24">
              <h2 id={`${c.id}-h`} className="mb-4 text-xs font-semibold tracking-[0.16em] uppercase">{c.title}</h2>
              <div className="border-border divide-border divide-y border-y">
                {c.items.map((item) => (
                  <details key={item.q} className="py-4">
                    <summary className="cursor-pointer text-sm font-medium">{item.q}</summary>
                    <p className="text-on-surface-secondary mt-2 text-sm">{t(item.a)}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <p className="text-sm">
            Still need help? <Link to="/info/contact-us" className="underline">Contact customer care</Link>.
          </p>
        </div>
      </div>
      {/* <p className="text-on-surface-secondary mt-10 text-xs">Demonstration content only. Answers are sample text for a demo storefront.</p> */}
    </main>
  );
}