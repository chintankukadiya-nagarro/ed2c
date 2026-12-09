export type FitOption = { value: string; label: string };
export type FitQuestion = { id: string; title: string; weight: number; options: FitOption[] };
export type FitProfile = { keyword: string; summary: string; suits: Partial<Record<string, string[]>> };

export const hairQuestions: FitQuestion[] = [
  {
    id: "hairType",
    title: "What is your hair type?",
    weight: 1,
    options: [
      { value: "fine", label: "Fine" },
      { value: "medium", label: "Medium" },
      { value: "thick", label: "Thick" },
      { value: "curly", label: "Curly or coily" },
    ],
  },
  {
    id: "concern",
    title: "What is your main concern?",
    weight: 2,
    options: [
      { value: "dry", label: "Dryness" },
      { value: "frizz", label: "Frizz" },
      { value: "dull", label: "Dullness" },
      { value: "fall", label: "Hair fall or thinning" },
      { value: "oily", label: "Oily roots" },
    ],
  },
  {
    id: "scalp",
    title: "How does your scalp feel?",
    weight: 1,
    options: [
      { value: "dry", label: "Dry" },
      { value: "normal", label: "Normal" },
      { value: "oily", label: "Oily" },
      { value: "sensitive", label: "Sensitive" },
    ],
  },
  {
    id: "treatment",
    title: "Is your hair coloured or bleached?",
    weight: 1,
    options: [
      { value: "natural", label: "Natural" },
      { value: "colored", label: "Coloured" },
      { value: "bleached", label: "Bleached or blonde" },
    ],
  },
];

export const skinQuestions: FitQuestion[] = [
  {
    id: "skinType",
    title: "What is your skin type?",
    weight: 1,
    options: [
      { value: "dry", label: "Dry" },
      { value: "combination", label: "Combination" },
      { value: "oily", label: "Oily" },
      { value: "sensitive", label: "Sensitive" },
    ],
  },
  {
    id: "concern",
    title: "What is your main concern?",
    weight: 2,
    options: [
      { value: "dryness", label: "Dryness" },
      { value: "blemishes", label: "Blemishes" },
      { value: "redness", label: "Redness" },
      { value: "sun", label: "Sun protection" },
      { value: "ageing", label: "Fine lines" },
    ],
  },
  {
    id: "sensitivity",
    title: "How easily does your skin react?",
    weight: 1,
    options: [
      { value: "high", label: "Very easily" },
      { value: "some", label: "Sometimes" },
      { value: "low", label: "Rarely" },
    ],
  },
  {
    id: "routine",
    title: "Which routine step are you looking for?",
    weight: 1,
    options: [
      { value: "cleanse", label: "Cleanse" },
      { value: "treat", label: "Treat" },
      { value: "moisturise", label: "Moisturise" },
      { value: "protect", label: "Protect" },
    ],
  },
];

const hairProfiles: FitProfile[] = [
  { keyword: "blond", summary: "Neutralises brassiness and cares for blonde and bleached hair.", suits: { concern: ["dull"], treatment: ["bleached"], hairType: ["fine", "medium", "thick", "curly"] } },
  { keyword: "chronologiste", summary: "Revives dull, tired lengths and boosts shine.", suits: { concern: ["dull", "dry"], treatment: ["colored", "natural"], scalp: ["normal", "dry"] } },
  { keyword: "genesis", summary: "Strengthens hair that is prone to fall.", suits: { concern: ["fall"], scalp: ["normal", "oily", "sensitive"], hairType: ["fine", "medium"] } },
  { keyword: "curl", summary: "Defines and hydrates curls and coils.", suits: { hairType: ["curly"], concern: ["dry", "frizz"] } },
  { keyword: "discipline", summary: "Smooths and controls frizz.", suits: { concern: ["frizz"], hairType: ["medium", "thick", "curly"] } },
  { keyword: "elixir", summary: "A finishing oil for smoothness and shine.", suits: { concern: ["dry", "frizz", "dull"], hairType: ["medium", "thick", "curly"] } },
  { keyword: "densifique", summary: "Adds density to fine, thinning hair.", suits: { concern: ["fall"], hairType: ["fine"] } },
  { keyword: "nutritive", summary: "Deep nourishment for dry hair.", suits: { concern: ["dry"], hairType: ["fine", "medium"], scalp: ["dry", "normal"] } },
  { keyword: "resistance", summary: "Rebuilds damaged, weakened hair.", suits: { concern: ["dry", "fall"], treatment: ["colored", "bleached"] } },
  { keyword: "symbiose", summary: "Soothes and balances sensitive or oily scalps.", suits: { scalp: ["oily", "sensitive"], concern: ["oily"] } },
];

const skinProfiles: FitProfile[] = [
  { keyword: "cicaplast", summary: "Soothes and repairs irritated, stressed skin.", suits: { skinType: ["dry", "sensitive", "combination"], concern: ["redness", "dryness"], sensitivity: ["high", "some"], routine: ["moisturise", "treat"] } },
  { keyword: "effaclar", summary: "Purifies and targets blemish-prone skin.", suits: { skinType: ["oily", "combination"], concern: ["blemishes"], routine: ["cleanse", "treat"] } },
  { keyword: "anthelios", summary: "High-protection sunscreen for daily use.", suits: { skinType: ["dry", "combination", "oily", "sensitive"], concern: ["sun"], routine: ["protect"] } },
  { keyword: "toleriane", summary: "Gentle care for sensitive, reactive skin.", suits: { skinType: ["sensitive", "dry"], concern: ["redness", "dryness"], sensitivity: ["high", "some"] } },
  { keyword: "lipikar", summary: "Replenishes very dry skin.", suits: { skinType: ["dry", "sensitive"], concern: ["dryness"], routine: ["moisturise", "cleanse"] } },
  { keyword: "hyalu", summary: "Hydrates and smooths fine lines.", suits: { concern: ["ageing", "dryness"], routine: ["treat", "moisturise"] } },
  { keyword: "retinol", summary: "Targets fine lines and uneven texture.", suits: { concern: ["ageing"], sensitivity: ["low", "some"], routine: ["treat"] } },
];

// Used when no keyword matches the product title
const hairDefault: FitProfile = {
  keyword: "",
  summary: "A general haircare product for everyday use.",
  suits: { hairType: ["fine", "medium", "thick"], concern: ["dry", "dull", "frizz"], scalp: ["normal", "dry"], treatment: ["natural", "colored"] },
};
const skinDefault: FitProfile = {
  keyword: "",
  summary: "A general skincare product for everyday use.",
  suits: { skinType: ["dry", "combination", "sensitive"], concern: ["dryness", "redness"], sensitivity: ["high", "some", "low"], routine: ["cleanse", "moisturise"] },
};

export function getFitSet(vendor: string | null | undefined) {
  const skin = vendor === "La Roche-Posay";
  return { questions: skin ? skinQuestions : hairQuestions, profiles: skin ? skinProfiles : hairProfiles, fallback: skin ? skinDefault : hairDefault };
}

export type FitResult = {
  score: number;
  label: string;
  summary: string;
  reasons: { question: string; answer: string; ok: boolean }[];
};

export function computeFit(
  title: string,
  handle: string,
  vendor: string | null | undefined,
  answers: Record<string, string>,
): FitResult {
  const { questions, profiles, fallback } = getFitSet(vendor);
  const text = `${title} ${handle}`.toLowerCase();
  const profile = profiles.find((p) => text.includes(p.keyword)) ?? fallback;

  let total = 0;
  let hit = 0;
  const reasons: FitResult["reasons"] = [];

  for (const q of questions) {
    const suited = profile.suits[q.id];
    if (!suited) continue;
    const answer = answers[q.id];
    const ok = suited.includes(answer);
    total += q.weight;
    if (ok) hit += q.weight;
    reasons.push({
      question: q.title,
      answer: q.options.find((o) => o.value === answer)?.label ?? "",
      ok,
    });
  }

  const score = total ? Math.round((hit / total) * 100) : 0;
  const label = score >= 80 ? "Great fit" : score >= 50 ? "Good fit" : "Partial fit";
  return { score, label, summary: profile.summary, reasons };
}