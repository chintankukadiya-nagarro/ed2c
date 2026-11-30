import type { Brand } from "~/lib/brand";

export type ChromeLink = {
  to: string;
  label: string;
};

/** Labels on the shared L'Oréal bar. The House site is the L'Oréal tab. */
export function brandBarLabel(key: string, fallback: string): string {
  if (key === "house") return "L’Oréal";
  if (key === "kerastase") return "Kérastase";
  if (key === "laroche-posay") return "La Roche-Posay";
  return fallback;
}

export function headerAnnouncement(brand: Brand): string | null {
  if (brand.key === "kerastase") {
    return "Luxe gift on all orders · 2 complimentary samples of your choice";
  }
  if (brand.key === "laroche-posay") {
    return "Free dermatologist video consultation · free shipping on all orders";
  }
  return null;
}

export function headerNav(brand: Brand): ChromeLink[] {
  if (brand.key === "kerastase") {
    return [
      { to: "/", label: "New" },
      { to: "/collections/kerastase", label: "Bestsellers" },
      { to: "/collections/kerastase", label: "Haircare Products" },
      { to: "/hair-quiz", label: "Hair Quiz" },
      { to: "/salon", label: "Find a Salon Near Me" },
      { to: "/consultation", label: "Expert Consultation" },
    ];
  }
  if (brand.key === "laroche-posay") {
    return [
      { to: "/collections/la-roche-posay", label: "Our Products" },
      { to: "/collections/la-roche-posay", label: "Best Sellers" },
      { to: "/skin-analysis", label: "Analyse Your Skin" },
      { to: "/consultation", label: "Expert Advice" },
      { to: "/collections/la-roche-posay", label: "Offers" },
    ];
  }
  return [
    { to: "/", label: "Discover" },
    { to: "/collections", label: "Our houses" },
    { to: "/diagnostics", label: "Beauty diagnostics" },
    { to: "/collections", label: "Find your routine" },
    { to: "/membership", label: "Membership" },
  ];
}

export function searchPlaceholder(brand: Brand): string {
  if (brand.key === "laroche-posay") return "Search skin concerns, products";
  if (brand.key === "kerastase") return "Search";
  return "Search products, concerns, or ask a question";
}
