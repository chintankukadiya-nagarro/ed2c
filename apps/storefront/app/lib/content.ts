export type Faq = { q: string; a: string };
export type FaqCategory = { id: string; title: string; items: Faq[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "orders",
    title: "Orders and delivery",
    items: [
      { q: "How do I place an order?", a: "Add products to your bag, open the bag and follow the checkout steps. You will get a confirmation email once the order is placed." },
      { q: "How long does delivery take?", a: "Standard delivery takes 4 to 7 working days, and 2 to 4 days in major cities. Enter your pincode on a product page to see timings for your area." },
      { q: "Can I change or cancel my order?", a: "You can cancel before the order is dispatched by contacting customer care. See the cancellation, return and refund policy for details." },
      { q: "How do I track my order?", a: "Sign in to your account and open your orders, or use the tracking link in your dispatch email." },
    ],
  },
  {
    id: "returns",
    title: "Returns and refunds",
    items: [
      { q: "What is the return window?", a: "Unopened, unused products can be returned within 14 days of delivery. Opened beauty products cannot be returned unless faulty." },
      { q: "What if my item is damaged or incorrect?", a: "Tell us within 7 days of delivery and we will arrange a replacement or refund at no extra cost." },
      { q: "When will I get my refund?", a: "Approved refunds go back to your original payment method within 5 to 10 working days of us receiving the item." },
    ],
  },
  {
    id: "products",
    title: "Products and advice",
    items: [
      { q: "Are the products genuine?", a: "Yes. All {brand} products are supplied directly through the brand's authorised channels." },
      { q: "How do I choose the right product?", a: "Use the hair quiz, book an expert consultation, or use the \"Check if this is right for you\" option on a product page." },
      { q: "Should I patch test?", a: "Yes, where the label advises it, especially with sensitive skin or scalp. Stop use and seek advice if irritation occurs." },
    ],
  },
  {
    id: "membership",
    title: "Membership and points",
    items: [
      { q: "How do I earn points?", a: "1 point = ₹1. You earn 5% back when shopping one brand and 10% back when shopping across two or more brands." },
      { q: "Do points expire?", a: "Points expire after 12 months of account inactivity. See the loyalty programme terms for details." },
      { q: "Do I need a separate login for each brand?", a: "No. Your account, bag and points balance are shared across all brand sites." },
    ],
  },
  {
    id: "account",
    title: "Account and payments",
    items: [
      { q: "Which payment methods are accepted?", a: "Cards, UPI, net banking and wallets are accepted at checkout, subject to availability." },
      { q: "I forgot my password. What do I do?", a: "Use \"Forgot password\" on the sign-in page and follow the link sent to your email." },
      { q: "How is my data used?", a: "Read our privacy policy and cookie policy for full details." },
    ],
  },
];

export type InfoPage = {
  slug: string;
  title: string;
  lede: string;
  blocks: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
};

export const infoPages: InfoPage[] = [
  {
    slug: "about-us",
    title: "About us",
    lede: "Beauty science, expert advice and care for every hair and skin need.",
    blocks: [
      { heading: "Who we are", paragraphs: ["{brand} is part of a family of beauty brands that bring together professional expertise and scientific research."] },
      { heading: "What we believe", bullets: ["Advice should be personal, not generic.", "Formulas should be tested and explained.", "Shopping across brands should be simple, with one account and one bag."] },
    ],
  },
  {
    slug: "contact-us",
    title: "Contact us",
    lede: "We are here to help with orders, products and your membership.",
    blocks: [
      { heading: "Customer care", bullets: ["Email: care@example.com", "Phone: +91 00000 00000", "Hours: Monday to Saturday, 10:00 to 19:00 IST"] },
      { heading: "Before you write", paragraphs: ["Please keep your order number handy. Many answers are in our FAQs."] },
      { heading: "Demo notice", paragraphs: ["Contact details on this page are placeholders for the demo."] },
    ],
  },
  {
    slug: "how-to-order",
    title: "How to order",
    lede: "Four steps from browsing to your door.",
    blocks: [
      { heading: "Steps", bullets: ["Find products with search, a collection or a consultation.", "Add them to your bag, across brands if you like.", "Check delivery to your pincode.", "Check out and receive your confirmation email."] },
    ],
  },
  {
    slug: "payment-options",
    title: "Payment options",
    lede: "Secure payment, handled at checkout.",
    blocks: [
      { heading: "Accepted methods", bullets: ["Credit and debit cards", "UPI", "Net banking", "Wallets"] },
      { heading: "Security", paragraphs: ["Payments are processed by our payment partner. We do not store your full card details."] },
    ],
  },
  {
    slug: "product-authenticity",
    title: "Product authenticity",
    lede: "How we make sure you receive genuine products.",
    blocks: [
      { heading: "Our promise", paragraphs: ["{brand} products are supplied directly through the brand's authorised channels and stored and shipped with care."] },
      { heading: "If something looks wrong", paragraphs: ["Contact customer care within 7 days of delivery with a photo of the product and packaging."] },
    ],
  },
];

export const getInfoPage = (slug: string | undefined) => infoPages.find((p) => p.slug === slug);