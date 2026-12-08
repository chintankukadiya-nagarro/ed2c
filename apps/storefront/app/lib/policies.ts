export type PolicyBlock = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Policy = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  blocks: PolicyBlock[];
};

export const POLICIES_UPDATED = "1 December 2026";

export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    summary: "How {brand} collects, uses and protects your personal information.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "Information we collect",
        paragraphs: ["When you use this store, we may collect the following information:"],
        bullets: [
          "Account details such as your name, email address, phone number and password.",
          "Order details including delivery and billing addresses and purchase history.",
          "Technical data such as device type, browser and pages visited.",
          "Preferences you share with us, such as product interests or newsletter choices.",
        ],
      },
      {
        heading: "How we use your information",
        bullets: [
          "To process and deliver your orders and handle returns.",
          "To manage your account and loyalty membership.",
          "To send updates and offers, only where you have opted in.",
          "To improve our website, products and services.",
        ],
      },
      {
        heading: "Sharing your information",
        paragraphs: [
          "We share data only with trusted partners who help us run the store, such as payment providers and delivery partners. We do not sell your personal information.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask to access, correct or delete your personal data, or withdraw your marketing consent at any time, by contacting our customer care team or using the unsubscribe link in any email.",
        ],
      },
      {
        heading: "Data retention and security",
        paragraphs: [
          "We keep your information only as long as needed for the purposes above or as required by law, and we use reasonable technical and organisational measures to protect it.",
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and conditions",
    summary: "The terms that apply when you browse and buy from {brand}.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "Using this website",
        paragraphs: [
          "By using this website you agree to these terms. If you do not agree, please do not use the site. This is a demonstration storefront and is not an official L’Oréal website.",
        ],
      },
      {
        heading: "Orders and pricing",
        bullets: [
          "An order is confirmed only when we send you an order confirmation email.",
          "Prices are shown in the currency displayed at checkout and may change without notice.",
          "We may cancel an order if a product is unavailable or a pricing error has occurred, and we will refund any payment made.",
        ],
      },
      {
        heading: "Accounts",
        paragraphs: [
          "You are responsible for keeping your login details secure and for all activity under your account.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All content on this site, including text, images and logos, belongs to its respective owners and may not be copied or reused without permission.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the extent permitted by law, {brand} is not liable for indirect or consequential losses arising from your use of this site.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: ["We may update these terms from time to time. The latest version is always on this page."],
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy / consent",
    summary: "How we use cookies and how you can manage your choices.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "What are cookies?",
        paragraphs: [
          "Cookies are small text files stored on your device that help the website work and help us understand how it is used.",
        ],
      },
      {
        heading: "Types of cookies we use",
        bullets: [
          "Essential: needed for the bag, checkout and login to work. These cannot be switched off.",
          "Preferences: remember choices such as your region or language.",
          "Analytics: help us understand how visitors use the site so we can improve it.",
          "Marketing: used to show relevant offers, only with your consent.",
        ],
      },
      {
        heading: "Managing your consent",
        paragraphs: [
          "You can accept or reject non-essential cookies when you first visit the site and change your choice at any time through your browser settings. Blocking some cookies may affect how the site works.",
        ],
      },
      {
        heading: "Shared across our brands",
        paragraphs: [
          "Your bag and login are shared across {brand} and our sister brand sites so that you can switch between them without signing in again.",
        ],
      },
    ],
  },
  {
    slug: "shipping-and-delivery",
    title: "Shipping and delivery policy",
    summary: "Delivery options, timelines and charges for your {brand} order.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "Delivery options",
        bullets: [
          "Standard delivery: 3 to 7 working days.",
          "Express delivery: 1 to 2 working days, where available.",
          "Free standard delivery on orders above the minimum shown at checkout.",
        ],
      },
      {
        heading: "Order processing",
        paragraphs: [
          "Orders are processed within 1 to 2 working days. You will receive an email with tracking details once your order has shipped.",
        ],
      },
      {
        heading: "Delivery issues",
        paragraphs: [
          "If your parcel is delayed, damaged or missing, please contact customer care within 7 days of the expected delivery date and we will investigate with the carrier.",
        ],
      },
      {
        heading: "Incorrect addresses",
        paragraphs: [
          "Please check your delivery address before placing your order. We cannot guarantee changes after dispatch, and additional charges may apply for redelivery.",
        ],
      },
    ],
  },
  {
    slug: "cancellation-return-refund",
    title: "Cancellation, return and refund policy",
    summary: "How to cancel an order, return a product and receive a refund.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "Cancelling an order",
        paragraphs: [
          "You can cancel an order before it is dispatched by contacting customer care. Once an order has shipped, you can return it after delivery instead.",
        ],
      },
      {
        heading: "Returns",
        bullets: [
          "You may return unopened, unused products within 14 days of delivery.",
          "Products must be in their original packaging with proof of purchase.",
          "For hygiene reasons, opened or used beauty products cannot be returned unless faulty.",
        ],
      },
      {
        heading: "Faulty or incorrect items",
        paragraphs: [
          "If you receive a damaged, faulty or incorrect item, tell us within 7 days of delivery and we will arrange a replacement or refund at no extra cost.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Approved refunds are issued to your original payment method within 5 to 10 working days of us receiving the returned item. Original delivery charges are refunded only for faulty or incorrect items.",
        ],
      },
    ],
  },
  {
    slug: "loyalty-programme-terms",
    title: "Loyalty programme terms",
    summary: "Terms for earning and redeeming points as a {brand} member.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "Joining",
        paragraphs: [
          "Membership is free and open to account holders aged 18 or over. One membership is allowed per person.",
        ],
      },
      {
        heading: "Earning points",
        bullets: [
          "Members earn points on eligible purchases, based on the amount paid after discounts.",
          "Bonus points may be offered during selected campaigns.",
          "Points are not earned on gift cards, delivery charges or taxes.",
        ],
      },
      {
        heading: "Redeeming points",
        paragraphs: [
          "Points can be redeemed for rewards or discounts shown in your account. Points have no cash value and cannot be transferred.",
        ],
      },
      {
        heading: "Expiry and returns",
        paragraphs: [
          "Points expire after 12 months of account inactivity. Points earned on a returned item will be removed from your balance.",
        ],
      },
      {
        heading: "Changes and termination",
        paragraphs: [
          "We may change the programme or these terms, or suspend a membership in cases of misuse, with reasonable notice where possible.",
        ],
      },
    ],
  },
  {
    slug: "consultation-terms",
    title: "Consultation terms and disclaimers",
    summary: "Important information about consultations and product recommendations.",
    updated: POLICIES_UPDATED,
    blocks: [
      {
        heading: "Nature of consultations",
        paragraphs: [
          "Consultations, diagnostics and recommendations offered through {brand} are for general beauty and personal care guidance only. They are not medical advice and do not replace consultation with a qualified healthcare professional.",
        ],
      },
      {
        heading: "Before using a product",
        bullets: [
          "Read the label and instructions carefully.",
          "Carry out a patch test where advised, especially if you have sensitive skin or scalp.",
          "Stop use and seek medical advice if irritation or an allergic reaction occurs.",
        ],
      },
      {
        heading: "Accuracy of information",
        paragraphs: [
          "Recommendations rely on the information you provide. Results vary between individuals and we cannot guarantee a specific outcome.",
        ],
      },
      {
        heading: "Booking and attendance",
        paragraphs: [
          "Where appointments are offered, please give at least 24 hours' notice to reschedule or cancel. Repeated no-shows may affect future bookings.",
        ],
      },
    //   {
    //     heading: "Demo notice",
    //     paragraphs: [
    //       "This is a demonstration storefront. No real consultations are provided and no personal data is collected for them.",
    //     ],
    //   },
    ],
  },
];

export const getPolicy = (slug: string | undefined) => policies.find((p) => p.slug === slug);

export const legalLinks = policies.map((p) => ({ to: `/policies/${p.slug}`, label: p.title }));