import { Link } from "react-router";

import { useBrand } from "~/lib/brand";
import type { StorefrontShop } from "~/lib/storefront-shop";

const linkClass = "inline-flex min-h-8 items-center text-sm text-white/80 no-underline hover:text-white";

export function Footer({ shopInfo }: { shopInfo: StorefrontShop }) {
  const brand = useBrand();
  const shop =
    brand.collectionHandles.length === 1 ? `/collections/${brand.collectionHandles[0]}` : "/collections";
  const about =
    brand.key === "laroche-posay"
      ? { to: "/science", label: "Our science" }
      : brand.key === "kerastase"
        ? { to: "/salon", label: "Find a salon" }
        : { to: "/diagnostics", label: "Beauty diagnostics" };

  return (
    <footer className="mt-auto bg-[var(--color-footer)] text-white">
      <div className="max-w-page px-margin mx-auto grid gap-10 py-14 md:grid-cols-4">
        <div>
          <h2 className="mb-3 text-sm tracking-[0.12em] uppercase">Services</h2>
          <ul role="list" className="grid gap-1">
            <li>
              <Link to={shop} className={linkClass}>
                Shop
              </Link>
            </li>
            <li>
              <Link to="/consultation" className={linkClass}>
                Consultation
              </Link>
            </li>
            <li>
              <Link to="/membership" className={linkClass}>
                Membership
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm tracking-[0.12em] uppercase">Customer care</h2>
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
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm tracking-[0.12em] uppercase">About {brand.name}</h2>
          <ul role="list" className="grid gap-1">
            <li>
              <Link to={about.to} className={linkClass}>
                {about.label}
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-sm text-white/70">
            A demonstration storefront. Not an official L’Oréal website.
          </p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <h2 className="mb-3 text-sm tracking-[0.12em] uppercase">Newsletter</h2>
          <label className="sr-only" htmlFor="newsletter-email">
            Email
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Email address"
            className="mb-3 min-h-11 border border-white/30 bg-transparent text-white"
          />
          <button type="button" className="h-11 border border-white px-4 text-sm text-white">
            Sign up
          </button>
        </form>
      </div>
      <div className="max-w-page px-margin mx-auto border-t border-white/15 py-4 text-xs text-white/70">
        {shopInfo.name}
      </div>
    </footer>
  );
}
