import { Link, useLocation } from "react-router";

import { useBrand, brandNameFromMatches } from "~/lib/brand";
import { formatPageTitle } from "~/lib/storefront-shop";

import type { Route } from "./+types/editorial";

type Page = {
  title: string;
  lede: string;
  body: string;
  action: string;
  art: string;
};

const PAGES: Record<string, Page> = {
  "/hair-quiz": {
    title: "Hair quiz",
    lede: "Find a starting point for your hair.",
    body: "This page shows the quiz layout. It does not scan a photo, score your hair, or recommend a routine.",
    action: "Start is not available",
    art: "/photos/k-quiz.jpg",
  },
  "/skin-analysis": {
    title: "Skin analysis",
    lede: "A two-minute look at your skin concerns.",
    body: "This page does not use your camera or build a routine.",
    action: "Analysis is not available",
    art: "/photos/l-allergy.jpg",
  },
  "/science": {
    title: "Our science",
    lede: "How La Roche-Posay develops skincare for sensitive skin.",
    body: "Formulas are developed with dermatologists and studied across phototypes. This page does not publish study data for a product.",
    action: "Read the ranges",
    art: "/photos/l-science.jpg",
  },
  "/diagnostics": {
    title: "Beauty diagnostics",
    lede: "Hair and skin tools, on each brand’s own site.",
    body: "The hair quiz and the skin analysis are explanations only. Neither one reads a photo or writes a result.",
    action: "Back home",
    art: "/photos/l-sensitive.jpg",
  },
};

export function meta({ matches, location }: Route.MetaArgs) {
  const page = PAGES[location.pathname];
  const name = brandNameFromMatches(matches);
  return [{ title: formatPageTitle(page?.title ?? "Page", name) }];
}

export default function Editorial() {
  const { pathname } = useLocation();
  const brand = useBrand();
  const page = PAGES[pathname];
  if (!page) throw new Response("Not found", { status: 404 });

  return (
    <main id="main-content" tabIndex={-1} className="max-w-page px-margin mx-auto w-full flex-1 py-16">
      <img src={page.art} alt="" className="mb-8 aspect-[16/7] w-full object-cover" />
      <h1 className="type-display max-w-2xl">{page.title}</h1>
      <p className="mt-4 max-w-xl text-lg">{page.lede}</p>
      <p className="text-on-surface-secondary mt-4 max-w-xl">{page.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className="rounded-button border-border h-11 border px-5 text-sm" disabled>
          {page.action}
        </button>
        {pathname === "/science" ? (
          <Link
            to="/collections/la-roche-posay"
            className="rounded-button button-primary inline-flex h-11 items-center px-5 text-sm no-underline"
          >
            Shop the ranges
          </Link>
        ) : null}
        {pathname === "/diagnostics" ? (
          <>
            {brand.key !== "laroche-posay" ? (
              <Link to="/hair-quiz" className="rounded-button button-primary inline-flex h-11 items-center px-5 text-sm no-underline">
                Hair quiz
              </Link>
            ) : null}
            {brand.key !== "kerastase" ? (
              <Link to="/skin-analysis" className="rounded-button border-border inline-flex h-11 items-center border px-5 text-sm no-underline">
                Skin analysis
              </Link>
            ) : null}
          </>
        ) : null}
      </div>
    </main>
  );
}
