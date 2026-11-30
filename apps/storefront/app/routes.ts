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
  route("salon", "routes/editorial.tsx", { id: "salon" }),
  route("consultation", "routes/editorial.tsx", { id: "consultation" }),
  route("skin-analysis", "routes/editorial.tsx", { id: "skin-analysis" }),
  route("science", "routes/editorial.tsx", { id: "science" }),
  route("membership", "routes/editorial.tsx", { id: "membership" }),
  route("diagnostics", "routes/editorial.tsx", { id: "diagnostics" }),
  route("*", "routes/catchall.tsx"),
] satisfies RouteConfig;
