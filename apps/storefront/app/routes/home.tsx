import { gql } from "@shopify/hydrogen";

import { COLLECTION_CARD_FRAGMENT, type CollectionCardData } from "~/components/CollectionCard";
import { HouseHome, KerastaseHome, LrpHome } from "~/components/home/Homes";
import { PRODUCT_CARD_FRAGMENT, type ProductCardData } from "~/components/ProductCard";
import { brandContext, brandNameFromMatches, presentBrandCatalog, useBrand, vendorFilters } from "~/lib/brand";
import { storefrontClientContext } from "~/lib/storefront";
import { formatPageTitle } from "~/lib/storefront-shop";

import type { Route } from "./+types/home";

const FEATURED_PRODUCT_COUNT = 8;

export const HOME_QUERY = gql(
  `
    query Home($handle: String!, $vendorFilters: [ProductFilter!]) {
      brandCollection: collection(handle: $handle) {
        ...CollectionCard
        title
        handle
        description
        image {
          url
          altText
        }
        brandProducts: products(first: 8, filters: $vendorFilters) {
          nodes {
            ...ProductCard
            featuredImage {
              url
              altText
            }
          }
        }
      }
    }
  `,
  [PRODUCT_CARD_FRAGMENT, COLLECTION_CARD_FRAGMENT],
);

export function meta({ matches }: Route.MetaArgs) {
  const name = brandNameFromMatches(matches);
  return [
    { title: formatPageTitle("Home", name) },
    {
      name: "description",
      content: `Shop ${name} products. This demonstration storefront is not an official L'Oréal website.`,
    },
  ];
}

/** Takes products from each list in turn, so the House site mixes brands. */
function interleave<T>(lists: readonly (readonly T[])[], limit: number): T[] {
  const result: T[] = [];
  for (let index = 0; result.length < limit; index++) {
    const row = lists.flatMap((list) => (index < list.length ? [list[index]!] : []));
    if (row.length === 0) break;
    result.push(...row);
  }
  return result.slice(0, limit);
}

export async function loader({ context }: Route.LoaderArgs) {
  const brand = context.get(brandContext);
  const storefrontClient = context.get(storefrontClientContext);
  const results = await Promise.all(
    brand.collectionHandles.map((handle) =>
      storefrontClient.graphql(HOME_QUERY, { variables: { handle, vendorFilters: vendorFilters(brand) } }),
    ),
  );
  const collections = results.flatMap(({ data }) => (data?.brandCollection ? [data.brandCollection] : []));

  const products = interleave(
    collections.map((collection) => collection.brandProducts.nodes),
    FEATURED_PRODUCT_COUNT,
  );
  const scoped = presentBrandCatalog(brand, products, { hasNextPage: false, endCursor: null }, products.length);

  const featuredProducts: ProductCardData[] = scoped.products;
  const featuredCollections: CollectionCardData[] = collections;

  return { featuredProducts, featuredCollections, heroCollections: collections };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const brand = useBrand();
  const products = loaderData.featuredProducts;

  return (
    <main className="flex-1" id="main-content" tabIndex={-1}>
      {brand.key === "kerastase" ? <KerastaseHome products={products} /> : null}
      {brand.key === "laroche-posay" ? <LrpHome products={products} /> : null}
      {brand.key === "house" ? <HouseHome products={products} /> : null}
    </main>
  );
}
