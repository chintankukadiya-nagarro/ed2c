import { Link } from "react-router";

import { brandNameFromMatches, useBrand } from "~/lib/brand";
import { getInfoPage, infoPages } from "~/lib/content";
import { formatPageTitle } from "~/lib/storefront-shop";

import type { Route } from "./+types/info.$slug";

export function loader({ params }: Route.LoaderArgs) {
  const page = getInfoPage(params.slug);
  if (!page) throw new Response("Not found", { status: 404 });
  return { page };
}

export function meta({ data, matches }: Route.MetaArgs) {
  return [{ title: formatPageTitle(data?.page.title ?? "Page", brandNameFromMatches(matches)) }];
}

export default function InfoPage({ loaderData }: Route.ComponentProps) {
  const { page } = loaderData;
  const brand = useBrand();
  const t = (text: string) => text.replaceAll("{brand}", brand.name);

  return (
    <main id="main-content" tabIndex={-1} className="max-w-page px-margin mx-auto grid w-full flex-1 gap-10 py-16 md:grid-cols-[220px_1fr]">
      <nav aria-label="Information pages" className="md:sticky md:top-24 md:self-start">
        <h2 className="mb-3 text-xs font-semibold tracking-[0.16em] uppercase">Information</h2>
        <ul role="list" className="grid gap-1 text-sm">
          {infoPages.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/info/${p.slug}`}
                aria-current={p.slug === page.slug ? "page" : undefined}
                className={`inline-flex min-h-8 items-center no-underline hover:underline ${p.slug === page.slug ? "font-semibold" : "text-on-surface-secondary"}`}
              >
                {p.title}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/faqs" className="text-on-surface-secondary inline-flex min-h-8 items-center no-underline hover:underline">FAQs</Link>
          </li>
        </ul>
      </nav>

      <article className="max-w-3xl">
        <h1 className="type-display">{page.title}</h1>
        <p className="mt-4 text-lg">{t(page.lede)}</p>
        <div className="mt-8 grid gap-8">
          {page.blocks.map((block) => (
            <section key={block.heading}>
              <h2 className="mb-2 text-lg font-medium">{block.heading}</h2>
              {block.paragraphs?.map((text) => (
                <p key={text} className="text-on-surface-secondary mb-2 text-sm leading-relaxed">{t(text)}</p>
              ))}
              {block.bullets ? (
                <ul role="list" className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
                  {block.bullets.map((item) => <li key={item}>{t(item)}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
        {/* <p className="text-on-surface-secondary mt-10 border-t pt-4 text-xs">Demonstration content only.</p> */}
      </article>
    </main>
  );
}