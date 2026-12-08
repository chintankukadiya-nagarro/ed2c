import { Link } from "react-router";

import { useBrand } from "~/lib/brand";
import { getPolicy, policies } from "~/lib/policies";
import type { Route } from "./+types/policies.$slug";

export function loader({ params }: Route.LoaderArgs) {
  const policy = getPolicy(params.slug);
  if (!policy) throw new Response("Not found", { status: 404 });
  return { policy };
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: data ? `${data.policy.title} | Policies` : "Policy not found" }];
}

export default function PolicyPage({ loaderData }: Route.ComponentProps) {
  const { policy } = loaderData;
  const brand = useBrand();
  const t = (text: string) => text.replaceAll("{brand}", brand.name);

  return (
    <main className="max-w-page px-margin mx-auto grid gap-10 py-14 md:grid-cols-[240px_1fr]">
      <nav aria-label="Legal and policy pages" className="md:sticky md:top-24 md:self-start">
        <h2 className="mb-3 text-xs font-semibold tracking-[0.16em] uppercase">Legal &amp; policy</h2>
        <ul role="list" className="grid gap-1">
          {policies.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/policies/${p.slug}`}
                aria-current={p.slug === policy.slug ? "page" : undefined}
                className={`inline-flex min-h-8 items-center text-sm no-underline hover:underline ${
                  p.slug === policy.slug ? "font-semibold" : "opacity-70"
                }`}
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <article className="max-w-3xl">
        <h1 className="text-3xl font-medium">{policy.title}</h1>
        <p className="mt-2 text-sm opacity-70">{t(policy.summary)}</p>
        <p className="mt-1 text-xs opacity-60">Last updated: {policy.updated}</p>

        <div className="mt-8 grid gap-8">
          {policy.blocks.map((block) => (
            <section key={block.heading}>
              <h2 className="mb-2 text-lg font-medium">{block.heading}</h2>
              {block.paragraphs?.map((text) => (
                <p key={text} className="mb-2 text-sm leading-relaxed">
                  {t(text)}
                </p>
              ))}
              {block.bullets && (
                <ul role="list" className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
                  {block.bullets.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <p className="mt-10 border-t pt-4 text-xs opacity-60">
          Demonstration content only. This page is placeholder text for a demo storefront and is not legal advice.
        </p>
      </article>
    </main>
  );
}