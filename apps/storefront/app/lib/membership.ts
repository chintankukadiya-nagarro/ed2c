export const POINT_VALUE = "1 point = ₹1";

export const earnTiers = [
  {
    rate: "5%",
    title: "Shop one brand",
    text: "Earn 5% of your eligible spend back as points when your order includes a single brand.",
    example: "₹2,000 spend → 100 points → ₹100 value",
  },
  {
    rate: "10%",
    title: "Shop two or more brands",
    text: "Earn 10% back when your order includes two or more brands, for example Kérastase and La Roche-Posay together.",
    example: "₹2,000 spend → 200 points → ₹200 value",
  },
];

export const categoryRewards = [
  {
    category: "Hair",
    brands: "Kérastase",
    text: "Points earned on hair care count towards your balance and can be redeemed on any brand.",
  },
  {
    category: "Skin",
    brands: "La Roche-Posay",
    text: "Points earned on skincare count towards your balance and can be redeemed on any brand.",
  },
];

export const benefits = [
  "Earn points on every eligible purchase across the brand sites.",
  "One account and one points balance across all brands.",
  "Higher rewards when you shop across brands.",
  "Member-only offers and early access to launches.",
];

export const eligibility = [
  "Open to customers aged 18 or over with a valid email address.",
  "One membership per person.",
  "Your existing store account is your membership. No separate card is needed.",
];

export const earnRules = [
  "Points are earned on the amount paid after discounts, excluding delivery charges and taxes.",
  "Points are credited after the return window closes.",
  "Points earned on a returned item are removed from your balance.",
  "Gift cards are not eligible for points.",
];

export const redeemRules = [
  "1 point is worth ₹1 at checkout.",
  "Points can be redeemed on any brand site, in whole-point amounts.",
  "Points cannot be exchanged for cash or transferred to another member.",
  "Points expire after 12 months of account inactivity.",
];

export const sampleMember = {
  name: "Sample Member",
  email: "sample.member@example.com",
  since: "March 2026",
  balance: 1250,
  lifetime: 4800,
  brandsShopped: ["Kérastase", "La Roche-Posay"],
  nextExpiry: "Points are active until March 2027",
};

export const faqs = [
  {
    q: "How do I join?",
    a: "Create a store account or sign in to your existing one. Your account is your membership and you start earning from your first eligible order.",
  },
  {
    q: "Am I already a member?",
    a: "If you have an account on any of our brand sites, you are. Use the email lookup on this page to check.",
  },
  {
    q: "How much is a point worth?",
    a: "1 point is worth ₹1 when redeemed at checkout.",
  },
  {
    q: "What is the difference between the 5% and 10% rewards?",
    a: "You earn 5% when an order contains one brand and 10% when it contains two or more brands.",
  },
  {
    q: "Do hair and skin purchases earn the same points?",
    a: "Yes. Hair and skin purchases earn at the same rates and go into one shared balance.",
  },
  {
    q: "When do my points appear?",
    a: "Points are credited after the return window for your order has closed.",
  },
  {
    q: "Do points expire?",
    a: "Points expire after 12 months of account inactivity.",
  },
];