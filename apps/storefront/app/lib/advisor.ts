import type { BrandKey } from "@ed2c/brands";

export type AdvisorLink = { label: string; href: string };

export type AdvisorReply = { text: string; links: AdvisorLink[] };

const MEDICAL = /patch|bald|bleed|pain|infect|rash|severe|cyst/;

export function advisorTitle(brand: BrandKey): string {
  if (brand === "kerastase") return "Kérastase hair expert";
  if (brand === "laroche-posay") return "La Roche-Posay skin advisor";
  return "L’Oréal beauty advisor";
}

export function advisorGreeting(brand: BrandKey): string {
  if (brand === "kerastase") {
    return "Bonjour. I’m your Kérastase hair expert. Tell me about your hair and I’ll suggest a starting ritual.";
  }
  if (brand === "laroche-posay") {
    return "Hello. I can help you find a La Roche-Posay routine for your skin. What would you like help with?";
  }
  return "Hello. I can help across Kérastase and La Roche-Posay. What are you looking for today?";
}

export function advisorChips(brand: BrandKey): string[] {
  if (brand === "kerastase") {
    return ["My hair falls more than usual", "Build me a frizz routine for monsoon", "What does Discipline do?"];
  }
  if (brand === "laroche-posay") {
    return ["Which sunscreen for oily skin?", "Is Cicaplast OK for sensitive skin?", "A routine for breakouts"];
  }
  return ["Hair fall and dry skin: what should I use?", "A gift under ₹6,000", "Sunscreen and a frizz routine for summer"];
}

function searchOn(current: BrandKey, owner: BrandKey, query: string): string {
  const path = `/search?q=${encodeURIComponent(query)}`;
  if (current === owner) return path;
  return `/go/${owner}?to=${encodeURIComponent(path)}`;
}

/** A prepared answer. Nothing here is looked up from a service. */
export function advisorReply(brand: BrandKey, question: string): AdvisorReply {
  const asked = question.toLowerCase();
  if (MEDICAL.test(asked)) {
    return {
      text: "That is something a dermatologist should see. This chat cannot assess it.",
      links: [],
    };
  }

  const hairFall = /fall|thin|loss|breakage/.test(asked);
  const frizz = /frizz|humid|monsoon|unruly/.test(asked);
  const elixir = /shine|dull|oil\b|elixir/.test(asked);
  const acne = /acne|breakout|pimple|blemish/.test(asked);
  const sun = /sunscreen|spf|sun|tan/.test(asked);
  const barrier = /dry|sensitive|irritat|red|barrier|cicaplast/.test(asked);
  const gift = /gift|mother|present/.test(asked);

  if (brand === "kerastase") {
    if (hairFall) {
      return {
        text: "For hair that feels weaker, start with Genesis: a scalp serum and the matching shampoo.",
        links: [{ label: "Shop Genesis", href: searchOn(brand, "kerastase", "Genesis") }],
      };
    }
    if (frizz || elixir) {
      return {
        text: "For frizz and shine, start with Discipline: the shampoo, then the mask once a week.",
        links: [{ label: "Shop Discipline", href: searchOn(brand, "kerastase", "Discipline") }],
      };
    }
    if (acne || sun || barrier) {
      return {
        text: "I cover Kérastase haircare. La Roche-Posay can help with skin.",
        links: [{ label: "La Roche-Posay", href: searchOn(brand, "laroche-posay", acne ? "Effaclar" : sun ? "Anthelios" : "Cicaplast") }],
      };
    }
  }

  if (brand === "laroche-posay") {
    if (acne) {
      return {
        text: "For breakouts, Effaclar morning and evening, with a sunscreen every morning.",
        links: [{ label: "Shop Effaclar", href: searchOn(brand, "laroche-posay", "Effaclar") }],
      };
    }
    if (sun) {
      return {
        text: "Anthelios is the everyday high protection, including finishes made for oily skin.",
        links: [{ label: "Shop Anthelios", href: searchOn(brand, "laroche-posay", "Anthelios") }],
      };
    }
    if (barrier) {
      return {
        text: "Cicaplast Baume B5+ is the soothing balm for dry, sensitive skin. Use it on clean skin.",
        links: [{ label: "Shop Cicaplast", href: searchOn(brand, "laroche-posay", "Cicaplast") }],
      };
    }
    if (hairFall || frizz || elixir) {
      return {
        text: "I cover La Roche-Posay skincare. Kérastase can help with hair.",
        links: [{ label: "Kérastase", href: searchOn(brand, "kerastase", hairFall ? "Genesis" : "Discipline") }],
      };
    }
  }

  if (brand === "house") {
    if (hairFall && barrier) {
      return {
        text: "Genesis is the Kérastase starting point for weaker hair. Cicaplast is the La Roche-Posay balm for dry, sensitive skin. Each opens on its own site.",
        links: [
          { label: "Genesis", href: searchOn(brand, "kerastase", "Genesis") },
          { label: "Cicaplast", href: searchOn(brand, "laroche-posay", "Cicaplast") },
        ],
      };
    }
    if (gift || (sun && (frizz || elixir))) {
      return {
        text: "Discipline and an Anthelios sunscreen can travel in one bag. Each product opens on the brand that sells it.",
        links: [
          { label: "Discipline", href: searchOn(brand, "kerastase", "Discipline") },
          { label: "Anthelios", href: searchOn(brand, "laroche-posay", "Anthelios") },
        ],
      };
    }
    if (hairFall) {
      return {
        text: "For hair that feels weaker, Genesis is the Kérastase starting point.",
        links: [{ label: "Genesis", href: searchOn(brand, "kerastase", "Genesis") }],
      };
    }
    if (frizz || elixir) {
      return {
        text: "For frizz and shine, Discipline is the Kérastase starting point.",
        links: [{ label: "Discipline", href: searchOn(brand, "kerastase", "Discipline") }],
      };
    }
    if (acne) {
      return {
        text: "For breakouts, Effaclar is the La Roche-Posay starting point, with sunscreen in the morning.",
        links: [{ label: "Effaclar", href: searchOn(brand, "laroche-posay", "Effaclar") }],
      };
    }
    if (sun) {
      return {
        text: "Anthelios is the La Roche-Posay sunscreen for everyday high protection.",
        links: [{ label: "Anthelios", href: searchOn(brand, "laroche-posay", "Anthelios") }],
      };
    }
    if (barrier) {
      return {
        text: "Cicaplast Baume B5+ is the La Roche-Posay balm for dry, sensitive skin.",
        links: [{ label: "Cicaplast", href: searchOn(brand, "laroche-posay", "Cicaplast") }],
      };
    }
  }

  return {
    text: "Tell me a little more, for example your main concern, and I’ll suggest a starting point.",
    links: [],
  };
}
