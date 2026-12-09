import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("products/:handle", "routes/product.tsx"),
  route("collections", "routes/collections.tsx"),
  route("collections/:handle", "routes/collection.tsx"),
  route("cart", "routes/cart.tsx"),
  route("search", "routes/search.tsx"),
  route("account", "routes/account.tsx"),
  route("hair-quiz", "routes/editorial.tsx", { id: "hair-quiz" }),
  route("salon", "routes/salon.tsx", { id: "salon" }),
  route("consultation", "routes/consultation.tsx", { id: "consultation" }),
  route("skin-analysis", "routes/editorial.tsx", { id: "skin-analysis" }),
  route("science", "routes/editorial.tsx", { id: "science" }),
  route("membership", "routes/membership.tsx", { id: "membership" }),
  route("diagnostics", "routes/editorial.tsx", { id: "diagnostics" }),
  route("policies/:slug", "routes/policies.$slug.tsx"),
  route("faqs", "routes/faqs.tsx"),
  route("info/:slug", "routes/info.$slug.tsx"),
  route("*", "routes/catchall.tsx"),
] satisfies RouteConfig;
