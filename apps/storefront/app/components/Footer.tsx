import { Link } from "react-router";

import { useBrand } from "~/lib/brand";
import type { StorefrontShop } from "~/lib/storefront-shop";
import { legalLinks } from "~/lib/policies";

const linkClass =
  "inline-flex min-h-8 items-center text-sm text-white/75 no-underline transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const headingClass = "mb-4 text-xs font-semibold tracking-[0.16em] uppercase text-white";

const socialLinks = [
  { href: "https://www.instagram.com", label: "Instagram" },
  { href: "https://www.facebook.com", label: "Facebook" },
  { href: "https://www.youtube.com", label: "YouTube" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
];

export function Footer({ shopInfo }: { shopInfo: StorefrontShop }) {
  const brand = useBrand();
  const shop =
    brand.collectionHandles.length === 1 ? `/collections/${brand.collectionHandles[0]}` : "/collections";
  const about =
    brand.key === "laroche-posay"
      ? { to: "/science", label: "Our science" }
      : brand.key === "kerastase"
        ? { to: "/salon", label: "Find a salon" }
        : { to: "/collections", label: "Our brands" };

  return (
    <footer className="mt-auto bg-[var(--color-footer)] text-white">
      {/* Newsletter band */}
      <div className="border-b border-white/15">
        <div className="max-w-page px-margin mx-auto grid items-center gap-6 py-10 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-medium tracking-wide">Join the {brand.name} community</h2>
            <p className="mt-1 text-sm text-white/70">
              Be the first to hear about new launches, expert advice and member offers.
            </p>
          </div>
          <form
            className="flex w-full flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email address"
              className="min-h-11 flex-1 border border-white/40 bg-transparent px-4 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
            />
            <button
              type="submit"
              className="h-11 bg-white px-8 text-xs font-semibold tracking-[0.14em] text-black uppercase transition-colors hover:bg-white/85"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="max-w-page px-margin mx-auto grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label="Services">
          <h2 className={headingClass}>Services</h2>
          <ul role="list" className="grid gap-1">
            <li>
              <Link to={shop} className={linkClass}>
                Shop
              </Link>
            </li>
            <li>
              <Link to="/membership" className={linkClass}>
                Membership
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Customer care">
          <h2 className={headingClass}>Customer care</h2>
          <ul role="list" className="grid gap-1">
            <li>
              <Link to="/search" className={linkClass}>
                Search
              </Link>
            </li>
            <li>
              <Link to="/account" className={linkClass}>
                Account
              </Link>
            </li>
            <li>
              <Link to="/cart" className={linkClass}>
                Bag
              </Link>
            </li>
            <li>
              <Link to="/policies/shipping-and-delivery" className={linkClass}>
                Shipping and delivery
              </Link>
            </li>
            <li>
              <Link to="/policies/cancellation-return-refund" className={linkClass}>
                Returns and refunds
              </Link>
            </li>
            <li>
              <Link to="/faqs" className={linkClass}>FAQs</Link>
            </li>
            <li>
              <Link to="/info/contact-us" className={linkClass}>Contact us</Link>
            </li>
            <li>
              <Link to="/info/how-to-order" className={linkClass}>How to order</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={`About ${brand.name}`}>
          <h2 className={headingClass}>About {brand.name}</h2>
          <ul role="list" className="grid gap-1">
            <li>
              <Link to={about.to} className={linkClass}>
                {about.label}
              </Link>
            </li>
            <li>
              <Link to="/policies/consultation-terms" className={linkClass}>
                Consultation terms
              </Link>
            </li>
            <li>
              <Link to="/info/about-us" className={linkClass}>About us</Link>
            </li>
            <li>
              <Link to="/info/product-authenticity" className={linkClass}>Product authenticity</Link>
            </li>
            <li>
              <Link to="/info/payment-options" className={linkClass}>Payment options</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Follow us</h2>
          <ul role="list" className="grid gap-1">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar: legal links + copyright */}
      <div className="border-t border-white/15">
        <div className="max-w-page px-margin mx-auto py-6">
          <nav aria-label="Legal and policy">
            <ul role="list" className="flex flex-wrap gap-x-6 gap-y-1">
              {legalLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-8 items-center text-xs text-white/70 no-underline hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 flex flex-col gap-2 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {shopInfo.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}