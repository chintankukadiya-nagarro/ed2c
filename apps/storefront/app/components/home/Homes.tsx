import { useMemo, useState } from "react";
import { Link } from "react-router";

import { ProductCard, type ProductCardData } from "~/components/ProductCard";
import { productPath, useBrand } from "~/lib/brand";

const section = "max-w-page px-margin mx-auto w-full py-14";

function collectionHref(handles: readonly string[]) {
  return handles.length === 1 ? `/collections/${handles[0]}` : "/collections";
}

function ProductRail({ products }: { products: readonly ProductCardData[] }) {
  if (products.length === 0) {
    return <p className="text-on-surface-secondary text-sm">More coming soon.</p>;
  }
  return (
    <ul role="list" className="flex gap-4 overflow-x-auto pb-2">
      {products.map((product) => (
        <li key={product.handle} className="w-56 shrink-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

function ProductTabs({ products, shop }: { products: readonly ProductCardData[]; shop: string }) {
  const [tab, setTab] = useState<"best" | "gift" | "new">("best");
  const groups = {
    best: products,
    gift: products.filter((product) => /set|gift|ritual|duo/i.test(product.title)),
    new: products.filter((product) => /\bnew\b/i.test(product.title)),
  };
  const tabs = [
    ["best", "Best Sellers"],
    ["gift", "Gift Sets"],
    ["new", "New In"],
  ] as const;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="tablist">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm ${tab === id ? "bg-on-surface text-surface" : "text-on-surface"}`}
          >
            {label}
          </button>
        ))}
        <Link to={shop} className="text-on-surface ml-auto text-sm underline underline-offset-4">
          View all
        </Link>
      </div>
      <ProductRail products={groups[tab]} />
    </div>
  );
}

type Slide = {
  kicker?: string;
  title: string;
  copy: string;
  cta: string;
  href: string;
  secondary?: { label: string; href: string };
  bg: string;
  dark?: boolean;
  art?: string;
  /** Wide campaign banners are cropped to the photograph on the right. */
  cover?: boolean;
};

function CampaignCarousel({
  slides,
  label,
  arrow,
  upper = false,
}: {
  slides: readonly Slide[];
  label: string;
  arrow: string;
  upper?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  if (!slide) return null;
  const shift = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length);

  return (
    <section
      className="relative flex min-h-[460px] items-center overflow-hidden"
      style={{ background: slide.bg, color: slide.dark ? "#fff" : "#000" }}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => shift(-1)}
        className={`absolute start-3 z-10 text-4xl ${arrow}`}
      >
        ‹
      </button>
      <div className="max-w-page px-margin mx-auto grid w-full items-center gap-8 py-16 md:grid-cols-2">
        <div>
          {slide.kicker ? <p className="text-xs tracking-[0.28em] uppercase">{slide.kicker}</p> : null}
          <h1 className={`mt-3 max-w-xl text-4xl leading-none font-medium tracking-[0.02em] md:text-6xl ${upper ? "uppercase" : ""}`}>
            {slide.title}
          </h1>
          <p className="mt-4 max-w-lg text-lg font-light opacity-80">{slide.copy}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={slide.href}
              className={`inline-flex h-11 items-center px-6 text-sm no-underline ${slide.dark ? "bg-white text-black" : "bg-[#262626] text-white"}`}
            >
              {slide.cta}
            </Link>
            {slide.secondary ? (
              <Link
                to={slide.secondary.href}
                className="inline-flex h-11 items-center border border-current px-6 text-sm no-underline"
              >
                {slide.secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
        {slide.art ? (
          <img
            src={slide.art}
            alt=""
            className={`hidden h-80 w-full md:block ${slide.cover ? "object-cover object-right" : "object-contain"}`}
          />
        ) : (
          <div className="bg-black/5 hidden min-h-64 md:block" aria-hidden="true" />
        )}
      </div>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => shift(1)}
        className={`absolute end-3 z-10 text-4xl ${arrow}`}
      >
        ›
      </button>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {slides.map((item, dot) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Slide ${dot + 1}`}
            aria-current={dot === index}
            onClick={() => setIndex(dot)}
            className={`h-2 w-2 rounded-full ${dot === index ? "bg-current" : "bg-current/30"}`}
          />
        ))}
      </div>
    </section>
  );
}

function IconRow({
  tiles,
}: {
  tiles: readonly { title: string; copy: string; href: string | null; art: string }[];
}) {
  return (
    <ul role="list" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((tile) => {
        const body = (
          <>
            <img src={tile.art} alt="" className="mb-3 aspect-[4/5] w-full object-cover" />
            <strong className="block">{tile.title}</strong>
            <span className="text-on-surface-secondary text-sm">{tile.copy}</span>
          </>
        );
        return (
          <li key={tile.title}>
            {tile.href ? (
              <Link to={tile.href} className="text-on-surface block no-underline">
                {body}
              </Link>
            ) : (
              <div>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function KerastaseHome({ products }: { products: readonly ProductCardData[] }) {
  const brand = useBrand();
  const shop = collectionHref(brand.collectionHandles);
  const ritual = products.slice(0, 4);
  const [giftOpen, setGiftOpen] = useState(false);
  const slides: Slide[] = [
    {
      kicker: "Genesis",
      title: "Stronger hair starts here",
      copy: "The Genesis anti-hair fall routine, from the salon to your home.",
      cta: "Discover Genesis",
      href: shop,
      bg: "linear-gradient(100deg,#F4E3E1 0%,#EBC9C6 55%,#E2B6B3 100%)",
      art: "/photos/k-genesis.jpg",
      cover: true,
    },
    {
      kicker: "Best sellers",
      title: "Little luxuries",
      copy: "Discover our iconic best sellers. Little luxuries that pay off.",
      cta: "Discover",
      href: shop,
      bg: "linear-gradient(100deg,#EFDCD6 0%,#E3C1B9 60%,#D9AFA6 100%)",
      art: "/photos/k-gloss-model.jpg",
    },
    {
      kicker: "Elixir Ultime",
      title: "Our iconic hair oil",
      copy: "L’Huile Originale: lasting shine, frizz control and heat protection in a few drops.",
      cta: "Shop Elixir Ultime",
      href: "/search?q=Elixir",
      bg: "linear-gradient(100deg,#2A2116 0%,#4A3417 60%,#6B4A1C 100%)",
      dark: true,
      art: "/photos/k-elixir.jpg",
      cover: true,
    },
  ];

  return (
    <>
      <CampaignCarousel slides={slides} label="Featured" arrow="text-current" upper />
      <div className="bg-surface-secondary px-4 py-4 text-center text-sm tracking-[0.14em] uppercase">
        The world’s leading luxury professional haircare brand
        <span className="text-on-surface-secondary mt-1 block text-xs tracking-normal normal-case">
          Source: kerastase.com
        </span>
      </div>

      <section className={section} aria-labelledby="icons-heading">
        <h2 id="icons-heading" className="text-center text-2xl font-medium">
          Shop the icons
        </h2>
        <p className="text-on-surface-secondary text-center font-light">Our signature ranges</p>
        <IconRow
          tiles={[
            { title: "Genesis", copy: "Anti-hair fall", href: shop, art: "/photos/k-icon-genesis.jpg" },
            { title: "Elixir Ultime", copy: "Our iconic hair oil", href: "/search?q=Elixir", art: "/photos/k-icon-elixir.jpg" },
            { title: "Discipline", copy: "Control for frizz", href: "/search?q=Discipline", art: "/photos/k-icon-discipline.jpg" },
          ]}
        />
      </section>

      <section className={section} aria-labelledby="products-heading">
        <h2 id="products-heading" className="mb-6 text-center text-2xl font-medium">
          Our products
        </h2>
        <ProductTabs products={products} shop={shop} />
      </section>

      <section
        className="bg-on-surface text-surface bg-cover bg-right"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,.82) 0%, rgba(0,0,0,.55) 48%, rgba(0,0,0,.25) 100%), url(/photos/k-quiz.jpg)",
        }}
        aria-labelledby="diag-heading"
      >
        <div className={`${section} max-w-3xl`}>
          <h2 id="diag-heading" className="text-3xl font-light">
            Read your hair in 2 minutes
          </h2>
          <p className="mt-3 max-w-xl font-light text-white/80">
            A few questions for a starting point. This page does not read a photo.
          </p>
          <Link to="/hair-quiz" className="mt-6 inline-flex h-11 items-center bg-white px-6 text-sm text-black no-underline">
            Start hair diagnosis
          </Link>
        </div>
      </section>

      <section className={section} aria-labelledby="services-heading">
        <h2 id="services-heading" className="text-center text-2xl font-medium">
          Your personal care
        </h2>
        <ul role="list" className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            ["K-Scan in salon", "A hair and scalp diagnosis, then a ritual at a partner salon.", "/salon", "Find a salon near me", "/photos/k-scan.jpg"],
            ["Hair diagnosis", "Questions for a personal starting point.", "/hair-quiz", "Start now", "/photos/k-quiz.jpg"],
            ["Free stylist consultation", "A video conversation with a Kérastase stylist.", "/consultation", "Book now", "/photos/k-chrono.jpg"],
          ].map(([title, copy, href, cta, art]) => (
            <li key={title}>
              <img src={art} alt="" className="mb-4 aspect-[4/3] w-full object-cover" />
              <h3 className="text-sm font-medium tracking-[0.14em] uppercase">{title}</h3>
              <p className="text-on-surface-secondary mt-2 font-light">{copy}</p>
              <Link to={href} className="mt-3 inline-block text-xs tracking-[0.16em] uppercase underline underline-offset-4">
                {cta}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-black text-white" aria-labelledby="ritual-heading">
        <div className={`${section} grid items-center gap-8 md:grid-cols-2`}>
          <img src="/photos/k-chrono.jpg" alt="" className="hidden min-h-64 w-full object-cover md:block" />
          <div>
            <h2 id="ritual-heading" className="text-3xl font-light">
              The Genesis ritual
              <span className="mt-1 block font-light">Four steps to stronger hair</span>
            </h2>
            <ol className="mt-6 list-none p-0">
              {ritual.map((product, index) => (
                <li key={product.handle} className="flex gap-4 border-t border-white/20 py-3">
                  <span>0{index + 1}</span>
                  <Link to={productPath(brand, product)} className="text-white no-underline">
                    {product.title}
                  </Link>
                </li>
              ))}
            </ol>
            <Link to={shop} className="mt-4 inline-flex h-11 items-center bg-white px-6 text-sm text-black no-underline">
              Shop the ritual
            </Link>
          </div>
        </div>
      </section>

      <section className={section}>
        <h2 className="text-center text-4xl font-medium">
          You dare,
          <span className="block font-light">we care</span>
        </h2>
      </section>

      {giftOpen ? (
        <aside className="border-border bg-surface fixed end-4 bottom-4 z-30 w-[min(100%-2rem,360px)] border p-5 shadow-lg">
          <button type="button" className="absolute end-3 top-3 text-sm" onClick={() => setGiftOpen(false)} aria-label="Close">
            Close
          </button>
          <p className="pr-10 text-sm font-medium">Sign up for an exclusive gift on your first order</p>
          <form
            className="mt-4 grid gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              setGiftOpen(false);
            }}
          >
            <input placeholder="First name" aria-label="First name" className="min-h-11" />
            <input placeholder="+91 Phone number" aria-label="Phone" inputMode="tel" className="min-h-11" />
            <button type="submit" className="button-primary h-11 text-sm">
              Claim now
            </button>
          </form>
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setGiftOpen(true)}
          className="bg-on-surface text-surface fixed end-0 bottom-24 z-30 px-3 py-2 text-xs tracking-[0.08em] uppercase"
        >
          Exclusive gift on your first order
        </button>
      )}
    </>
  );
}

const LRP_CONCERNS = [
  { id: "dry", label: "Dryness", why: "Repair care for dry, fragile skin.", test: (title: string) => /cicaplast|repair|baume|dry/i.test(title) },
  { id: "acne", label: "Acne", why: "Care developed for oily, acne-prone skin.", test: (title: string) => /effaclar|acne|oily/i.test(title) },
  { id: "sun", label: "Sun", why: "Very high sun protection for everyday wear.", test: (title: string) => /anthelios|sun|spf|uv/i.test(title) },
  { id: "spots", label: "Dark spots", why: "Care for dark spots.", test: (title: string) => /mela|spot|pigment/i.test(title) },
];

export function LrpHome({ products }: { products: readonly ProductCardData[] }) {
  const brand = useBrand();
  const shop = collectionHref(brand.collectionHandles);
  const [concern, setConcern] = useState(LRP_CONCERNS[0]!.id);
  const chosen = LRP_CONCERNS.find((item) => item.id === concern) ?? LRP_CONCERNS[0]!;
  const matched = useMemo(() => products.filter((product) => chosen.test(product.title)), [chosen, products]);
  const slides: Slide[] = [
    {
      title: "Life-changing skincare, developed with dermatologists.",
      copy: "For sensitive skin and real skin concerns. Read about the analysis, or talk to a dermatologist.",
      cta: "Analyse my skin",
      href: "/skin-analysis",
      secondary: { label: "Talk to a dermatologist", href: "/consultation" },
      bg: "linear-gradient(180deg,#EEF4FB,#fff)",
      art: "/photos/l-sensitive.jpg",
    },
    {
      title: "Anthelios UVMune 400",
      copy: "Very high protection, with a finish made for everyday wear.",
      cta: "Shop Anthelios",
      href: "/search?q=Anthelios",
      secondary: { label: "Talk to a dermatologist", href: "/consultation" },
      bg: "linear-gradient(180deg,#FFF3E2,#fff)",
      art: "/photos/l-icon-anthelios.png",
    },
    {
      title: "Effaclar for acne-prone skin",
      copy: "A routine developed with dermatologists for breakouts and marks.",
      cta: "Shop Effaclar",
      href: "/search?q=Effaclar",
      secondary: { label: "Talk to a dermatologist", href: "/consultation" },
      bg: "linear-gradient(180deg,#E8F3FC,#fff)",
      art: "/photos/l-icon-effaclar.png",
    },
  ];

  return (
    <>
      <CampaignCarousel slides={slides} label="Featured" arrow="text-primary" />
      <div className="bg-primary px-4 py-4 text-center text-sm text-white">
        No.1 dermatologist recommended skincare brand worldwide · recommended by 100,000 dermatologists · 800+ clinical studies
        <span className="mt-1 block text-xs text-[#D6E4F5]">Source: loreal.com</span>
      </div>

      <section className={section} aria-labelledby="icons-heading">
        <h2 id="icons-heading" className="text-3xl font-bold">Shop the icons</h2>
        <IconRow
          tiles={[
            { title: "Anthelios", copy: "Sun protection", href: "/search?q=Anthelios", art: "/photos/l-icon-anthelios.png" },
            { title: "Mela B3", copy: "Dark spots", href: "/search?q=Mela", art: "/photos/l-icon-mela.png" },
            { title: "Cicaplast", copy: "Repair and soothe", href: "/search?q=Cicaplast", art: "/photos/l-icon-cica.png" },
            { title: "Effaclar", copy: "Acne-prone skin", href: "/search?q=Effaclar", art: "/photos/l-icon-effaclar.png" },
          ]}
        />
      </section>

      <section
        className="bg-primary bg-cover bg-right text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(15,76,156,.9) 0%, rgba(15,76,156,.62) 55%, rgba(15,76,156,.35) 100%), url(/photos/l-sensitive.jpg)",
        }}
        aria-labelledby="skin-heading"
      >
        <div className={section}>
          <h2 id="skin-heading" className="text-3xl font-bold">Read your skin in 30 seconds</h2>
          <p className="mt-3 max-w-xl text-white/90">A short explanation of the analysis. This page does not use your camera.</p>
          <Link to="/skin-analysis" className="mt-6 inline-flex h-11 items-center rounded-[12px] bg-white px-6 text-sm font-semibold text-[#0F4C9C] no-underline">
            Analyse my skin
          </Link>
        </div>
      </section>

      <section className={section} aria-labelledby="products-heading">
        <h2 id="products-heading" className="mb-2 text-3xl font-bold">Our products</h2>
        <ProductTabs products={products} shop={shop} />
      </section>

      <section className={section} aria-labelledby="concern-heading">
        <h2 id="concern-heading" className="text-3xl font-bold">What’s your skin concern?</h2>
        <p className="text-on-surface-secondary mt-2">Choose one to filter the products already on this page.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {LRP_CONCERNS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={concern === item.id}
              onClick={() => setConcern(item.id)}
              className={`rounded-full border px-4 py-2 text-sm ${concern === item.id ? "border-primary bg-primary text-white" : "border-border"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-6 text-xl font-bold">{chosen.why}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/consultation" className="rounded-button border-primary text-primary inline-flex h-11 items-center border px-5 text-sm font-semibold no-underline">
            Book a free dermatologist consult
          </Link>
        </div>
        <div className="mt-8">
          <ProductRail products={matched} />
        </div>
      </section>

      <section className={section}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold">When we look at skin, we see people.</h2>
            <p className="text-on-surface-secondary mt-2 max-w-xl text-lg">
              Free video consultations with a dermatologist are described here. Booking does not send a request.
            </p>
          </div>
          <Link to="/consultation" className="rounded-button button-primary inline-flex h-11 items-center px-5 text-sm font-semibold no-underline">
            Book a free consult
          </Link>
        </div>
      </section>
    </>
  );
}

const HOUSE_FINDS = [
  { id: "hair", label: "Hair fall", why: "Kérastase care for weakened hair, from the products on this site.", test: (title: string) => /genesis|serum|hair fall|densif/i.test(title) },
  { id: "frizz", label: "Frizz in humidity", why: "Smoothing care and hair oil from Kérastase.", test: (title: string) => /discipline|elixir|frizz|oil/i.test(title) },
  { id: "breakouts", label: "Breakouts", why: "La Roche-Posay care for acne-prone skin.", test: (title: string) => /effaclar|acne/i.test(title) },
  { id: "sensitive", label: "Dry, sensitive skin", why: "Barrier care from La Roche-Posay.", test: (title: string) => /cicaplast|baume|repair/i.test(title) },
  { id: "sun", label: "Sun protection", why: "Sunscreen from La Roche-Posay.", test: (title: string) => /anthelios|spf|sun/i.test(title) },
  { id: "both", label: "Hair and skin together", why: "One bag across both houses.", test: () => true },
];

export function HouseHome({ products }: { products: readonly ProductCardData[] }) {
  const [find, setFind] = useState(HOUSE_FINDS[0]!.id);
  const chosen = HOUSE_FINDS.find((item) => item.id === find) ?? HOUSE_FINDS[0]!;
  const matched = useMemo(() => products.filter((product) => chosen.test(product.title)), [chosen, products]);

  return (
    <>
      <section className="bg-surface-secondary">
        <div className={`${section} grid items-center gap-10 md:grid-cols-2`}>
          <img src="/photos/l-sensitive.jpg" alt="" className="hidden min-h-72 w-full object-cover md:block" />
          <div>
            <h1 className="max-w-xl text-4xl leading-tight font-bold md:text-6xl">
              Expert beauty, direct from L’Oréal’s houses.
            </h1>
            <p className="text-on-surface-secondary mt-4 max-w-lg text-lg">
              Kérastase and La Roche-Posay, with diagnostics, expert advice, one bag and one membership.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#house-concerns" className="button-primary inline-flex h-11 items-center px-5 text-sm no-underline">
                Find your routine
              </a>
              <Link to="/diagnostics" className="border-on-surface inline-flex h-11 items-center border px-5 text-sm no-underline">
                Beauty diagnostics
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={section} aria-labelledby="houses-heading">
        <h2 id="houses-heading" className="text-4xl font-bold">Our houses</h2>
        <p className="text-on-surface-secondary mt-2">Each with its own identity and site, all part of L’Oréal.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <a href="/go/kerastase" className="flex flex-col gap-2 no-underline">
            <img src="/photos/k-gloss-model.jpg" alt="" className="aspect-[4/5] w-full object-cover" />
            <span className="text-on-surface-secondary text-xs tracking-[0.14em] uppercase">Professional Products Division</span>
            <strong className="font-wordmark text-2xl font-normal">KÉRASTASE</strong>
            <span className="text-on-surface-secondary">Luxury professional haircare since 1964.</span>
            <span className="text-sm underline underline-offset-4">Discover</span>
          </a>
          <a href="/go/laroche-posay" className="flex flex-col gap-2 no-underline">
            <img src="/photos/l-makeup.jpg" alt="" className="aspect-[4/5] w-full object-cover" />
            <span className="text-on-surface-secondary text-xs tracking-[0.14em] uppercase">Dermatological Beauty Division</span>
            <strong className="text-xl font-extrabold tracking-[0.05em] text-[#0F4C9C]">LA ROCHE-POSAY</strong>
            <span className="text-on-surface-secondary">Life-changing skincare, developed with dermatologists.</span>
            <span className="text-sm underline underline-offset-4">Discover</span>
          </a>
          <div className="flex flex-col gap-2">
            <img src="/photos/l-footer.webp" alt="" className="aspect-[4/5] w-full object-cover" />
            <span className="text-on-surface-secondary text-xs tracking-[0.14em] uppercase">L’Oréal’s four divisions</span>
            <strong className="text-xl">Coming next</strong>
            <span className="text-on-surface-secondary">New houses join on their own domain, with the same bag, checkout and membership.</span>
          </div>
        </div>
      </section>

      <section className={section} aria-labelledby="diag-heading">
        <h2 id="diag-heading" className="text-4xl font-bold">Beauty diagnostics</h2>
        <p className="text-on-surface-secondary mt-2">A few questions, then a routine. These pages do not use your camera.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["/hair-quiz", "Kérastase", "Hair diagnosis", "Questions for a starting ritual.", "/photos/k-quiz.jpg"],
            ["/skin-analysis", "La Roche-Posay", "Skin analysis", "A short look at hydration, shine and tone.", "/photos/l-allergy.jpg"],
            ["/consultation", "Both houses", "Talk to an expert", "A video conversation, described here. Booking does not send a request.", "/photos/k-scan.jpg"],
          ].map(([href, house, title, copy, art]) => (
            <Link key={title} to={href} className="flex flex-col gap-2 no-underline">
              <img src={art} alt="" className="aspect-[4/3] w-full object-cover" />
              <span className="text-on-surface-secondary text-xs tracking-[0.14em] uppercase">{house}</span>
              <strong className="text-xl">{title}</strong>
              <span className="text-on-surface-secondary">{copy}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={section} id="house-concerns" aria-labelledby="find-heading">
        <h2 id="find-heading" className="text-4xl font-bold">What are you looking for today?</h2>
        <p className="text-on-surface-secondary mt-2">Pick one to filter products from both houses.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {HOUSE_FINDS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={find === item.id}
              onClick={() => setFind(item.id)}
              className={`rounded-full border px-4 py-2 text-sm ${find === item.id ? "border-on-surface bg-on-surface text-surface" : "border-border"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-xl">{chosen.why}</p>
        <div className="mt-6">
          <ProductRail products={matched} />
        </div>
      </section>

      <section className={section} aria-labelledby="loved-heading">
        <h2 id="loved-heading" className="mb-8 text-4xl font-bold">Most loved across our houses</h2>
        <ProductRail products={products} />
      </section>

      <section className="bg-black text-white">
        <div className={`${section} grid items-center gap-8 md:grid-cols-2`}>
          <div>
            <h2 className="text-3xl font-bold">One membership across brands</h2>
            <p className="mt-3 text-white/85">
              One account across both houses. Points and rewards are not recorded on this demonstration.
            </p>
            <Link to="/membership" className="mt-6 inline-flex h-11 items-center bg-white px-5 text-sm text-black no-underline">
              View my privileges
            </Link>
          </div>
          <ol className="grid list-none gap-4 p-0">
            {[
              ["Shop any brand", "One account, one balance"],
              ["Points land instantly", "Described here, not calculated"],
              ["Swap for the real thing", "Full-size products, when rewards are live"],
            ].map(([title, copy], index) => (
              <li key={title} className="flex gap-4">
                <span className="inline-flex h-8 w-8 items-center justify-center border border-white text-sm">{index + 1}</span>
                <span>
                  <strong className="block">{title}</strong>
                  <span className="text-white/75">{copy}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Over a century of beauty science</h2>
            <p className="text-on-surface-secondary mt-2 max-w-lg text-lg">
              From the first hair dye L’Oréal made in 1909 to today’s diagnostics.
            </p>
          </div>
          <ul role="list" className="grid grid-cols-3 gap-4">
            {[
              ["1st", "beauty group worldwide"],
              ["40", "international brands"],
              ["150+", "countries"],
            ].map(([figure, copy]) => (
              <li key={figure}>
                <b className="block text-3xl">{figure}</b>
                <span className="text-on-surface-secondary text-sm">{copy}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-on-surface-secondary mt-3 text-xs">Figures from loreal.com.</p>
      </section>

      <section className={section}>
        <ul role="list" className="grid gap-6 md:grid-cols-4">
          {[
            ["100% authentic", "Shipped by L’Oréal’s official distributor"],
            ["One bag", "Shop every house, pay once"],
            ["UPI, cards or COD", "Secure checkout, GST invoice"],
            ["Free returns", "Doorstep pickup on unopened products"],
          ].map(([title, copy]) => (
            <li key={title}>
              <strong className="block">{title}</strong>
              <span className="text-on-surface-secondary text-sm">{copy}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
