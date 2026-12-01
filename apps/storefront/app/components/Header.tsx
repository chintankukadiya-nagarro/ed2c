import { Link, useLocation } from "react-router";

import { useAdvisor } from "~/components/Advisor";
import { useBrand } from "~/lib/brand";
import { useCart } from "~/lib/cart";
import { CART_DRAWER_ID, SEARCH_DRAWER_ID, openDialogFromLinkClick } from "~/lib/cart-drawer";
import { headerAnnouncement, headerNav, searchPlaceholder, type ChromeLink } from "~/lib/chrome";

import { MobileNav, MobileNavTrigger } from "./MobileNav";

function cartCountLabel(count: number) {
  return count === 1 ? "Bag (1 item)" : `Bag (${count} items)`;
}

function liveCartCountLabel(count: number) {
  return count === 1 ? "1 item in bag" : `${count} items in bag`;
}

function displayCount(count: number) {
  return count > 99 ? "99+" : String(count);
}

function isCurrent(to: string, pathname: string) {
  if (to === "/") return pathname === "/";
  return pathname === to;
}

const iconButton =
  "focus-visible:outline-accent h-11 w-11 cursor-pointer items-center justify-center rounded-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

function AskButton({ className, label }: { className: string; label: string }) {
  const { openAdvisor } = useAdvisor();
  return (
    <button type="button" className={className} aria-label={label} onClick={() => openAdvisor()}>
      <span className="text-xs tracking-[0.08em] uppercase">Ask</span>
    </button>
  );
}

function SearchButton({ label, className }: { label: string; className: string }) {
  return (
    <Link
      to="/search"
      className={`${iconButton} ${className}`}
      aria-label="Search"
      aria-controls={SEARCH_DRAWER_ID}
      aria-haspopup="dialog"
      data-testid="search-trigger"
      onClick={(event) => openDialogFromLinkClick(event, SEARCH_DRAWER_ID)}
    >
      <img src="/icons/icon-search.svg" alt="" className="size-5" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </Link>
  );
}

function SearchField({ placeholder, className }: { placeholder: string; className: string }) {
  return (
    <Link
      to="/search"
      aria-label="Search"
      aria-controls={SEARCH_DRAWER_ID}
      aria-haspopup="dialog"
      data-testid="search-trigger"
      onClick={(event) => openDialogFromLinkClick(event, SEARCH_DRAWER_ID)}
      className={`border-border text-on-surface-secondary focus-visible:outline-accent inline-flex min-h-11 items-center gap-2 border px-4 text-sm no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <img src="/icons/icon-search.svg" alt="" className="size-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{placeholder}</span>
    </Link>
  );
}

function AccountLink({ className, label = "Account" }: { className: string; label?: string }) {
  return (
    <Link
      to="/account"
      className={`${iconButton} text-on-surface ${className}`}
      aria-label={label}
    >
      <img src="/icons/icon-user.svg" alt="" className="size-5" aria-hidden="true" />
    </Link>
  );
}

function BagLink({ count, className }: { count: number; className: string }) {
  return (
    <Link
      to="/cart"
      className={`${iconButton} text-on-surface relative ${className}`}
      aria-label={cartCountLabel(count)}
      aria-controls={CART_DRAWER_ID}
      aria-haspopup="dialog"
      data-testid="cart-trigger"
      onClick={(event) => openDialogFromLinkClick(event, CART_DRAWER_ID)}
    >
      <span className="relative inline-flex size-5 items-center justify-center" aria-hidden="true">
        <img src="/icons/icon-cart.svg" alt="" className="size-5" />
        {count > 0 ? (
          <span className="bg-interactive text-interactive-text absolute end-0 top-0 flex h-5 min-w-5 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full px-1 text-xs font-medium">
            {displayCount(count)}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

function MainNav({ links, tracked }: { links: readonly ChromeLink[]; tracked?: boolean }) {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Main navigation"
      className={`flex min-w-0 items-center gap-6 overflow-x-auto px-4 py-2 md:px-8 ${tracked ? "text-[12px] tracking-[0.14em] uppercase" : "text-sm"}`}
      data-desktop-nav
    >
      {links.map((link) => (
        <Link
          key={link.label}
          to={link.to}
          aria-current={isCurrent(link.to, pathname) ? "page" : undefined}
          className="text-on-surface focus-visible:outline-accent shrink-0 py-2 whitespace-nowrap no-underline hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:underline aria-[current=page]:underline-offset-8"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function Announcement({ text }: { text: string }) {
  return (
    <div className="bg-on-surface text-surface px-4 py-2 text-center text-[12px] tracking-[0.04em]">
      {text}
    </div>
  );
}

function KerastaseHeader({ count }: { count: number }) {
  const brand = useBrand();
  const announcement = headerAnnouncement(brand);
  return (
    <header className="border-border bg-surface border-b">
      {announcement ? <Announcement text={announcement} /> : null}
      <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <div className="flex items-center">
          <span className="md:hidden">
            <MobileNavTrigger />
          </span>
          <SearchButton label={searchPlaceholder(brand)} className="inline-flex md:hidden" />
          <div className="text-on-surface-secondary hidden items-center gap-3 text-[12px] md:flex">
            <Link to="/account" className="hover:text-on-surface no-underline">
              Help
            </Link>
            <span aria-hidden="true" className="bg-border h-3 w-px" />
            <Link to="/salon" className="hover:text-on-surface no-underline">
              Salon locator
            </Link>
            <span aria-hidden="true" className="bg-border h-3 w-px" />
            <Link to="/membership" className="hover:text-on-surface no-underline">
              Loyalty programme
            </Link>
          </div>
        </div>
        <Link
          to="/"
          aria-label="Kérastase Paris home"
          className="text-on-surface flex flex-col items-center justify-self-center no-underline"
        >
          <span
            data-testid="site-name"
            className="font-wordmark text-[22px] leading-none tracking-[0.18em] md:text-[36px]"
          >
            KÉRASTASE
          </span>
          <span className="mt-1 text-[9px] tracking-[0.42em] md:text-[10px]">PARIS</span>
        </Link>
        <div className="flex items-center justify-end">
          <AskButton className={`${iconButton} hidden px-3 text-xs tracking-[0.14em] uppercase md:inline-flex md:w-auto`} label="Ask a Kérastase hair expert" />
          <AccountLink className="hidden md:inline-flex" label="My account" />
          <BagLink count={count} className="inline-flex" />
        </div>
      </div>
      <div className="mx-auto hidden max-w-[1440px] items-center md:flex">
        <MainNav links={headerNav(brand)} tracked />
        <SearchField
          placeholder={searchPlaceholder(brand)}
          className="mr-8 ml-auto hidden w-44 shrink-0 md:inline-flex"
        />
      </div>
      <div className="md:hidden">
        <MainNav links={headerNav(brand)} tracked />
      </div>
      <MobileNav />
      <span aria-live="polite" aria-atomic="true" className="sr-only">
        {liveCartCountLabel(count)}
      </span>
    </header>
  );
}

function LrpHeader({ count }: { count: number }) {
  const brand = useBrand();
  const announcement = headerAnnouncement(brand);
  return (
    <header className="border-border bg-surface border-b">
      {announcement ? <Announcement text={announcement} /> : null}
      <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 md:grid-cols-[auto_1fr_auto] md:px-8">
        <div className="flex items-center gap-1">
          <span className="md:hidden">
            <MobileNavTrigger />
          </span>
          <Link to="/" className="text-primary flex flex-col no-underline" aria-label="La Roche-Posay home">
            <span
              data-testid="site-name"
              className="font-wordmark text-[15px] leading-tight font-extrabold tracking-[0.06em] md:text-[22px]"
            >
              LA ROCHE-POSAY
            </span>
            <span className="text-on-surface-secondary text-[9px] tracking-[0.22em] md:text-[10.5px]">
              LABORATOIRE DERMATOLOGIQUE
            </span>
          </Link>
        </div>
        <div className="hidden justify-center md:flex">
          <SearchField placeholder={searchPlaceholder(brand)} className="w-full max-w-md rounded-full" />
        </div>
        <div className="flex items-center justify-end">
          <SearchButton label={searchPlaceholder(brand)} className="inline-flex md:hidden" />
          <AskButton className={`${iconButton} hidden px-3 md:inline-flex md:w-auto`} label="Ask the advisor" />
          <AccountLink className="inline-flex" />
          <BagLink count={count} className="inline-flex" />
        </div>
      </div>
      <div className="mx-auto max-w-[1440px]">
        <MainNav links={headerNav(brand)} />
      </div>
      <MobileNav />
      <span aria-live="polite" aria-atomic="true" className="sr-only">
        {liveCartCountLabel(count)}
      </span>
    </header>
  );
}

function HouseHeader({ count }: { count: number }) {
  const brand = useBrand();
  return (
    <header className="border-border bg-surface border-b">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 md:px-8">
        <div className="flex items-center">
          <span className="md:hidden">
            <MobileNavTrigger />
          </span>
          <Link
            to="/"
            aria-label="L’Oréal home"
            className="text-on-surface font-wordmark text-lg tracking-[0.22em] no-underline md:text-2xl"
          >
            <span data-testid="site-name">L’ORÉAL</span>
          </Link>
        </div>
        <div className="hidden justify-center px-6 md:flex">
          <SearchField placeholder={searchPlaceholder(brand)} className="w-full max-w-xl" />
        </div>
        <div className="flex items-center justify-end">
          <SearchButton label={searchPlaceholder(brand)} className="inline-flex md:hidden" />
          <AskButton className={`${iconButton} hidden px-3 md:inline-flex md:w-auto`} label="Ask the advisor" />
          <AccountLink className="inline-flex" />
          <BagLink count={count} className="inline-flex" />
        </div>
      </div>
      <div className="mx-auto max-w-[1440px]">
        <MainNav links={headerNav(brand)} />
      </div>
      <MobileNav />
      <span aria-live="polite" aria-atomic="true" className="sr-only">
        {liveCartCountLabel(count)}
      </span>
    </header>
  );
}

export function Header() {
  const totalQuantity = useCart((state) => state.data?.totalQuantity ?? 0);
  const brand = useBrand();
  if (brand.key === "kerastase") return <KerastaseHeader count={totalQuantity} />;
  if (brand.key === "laroche-posay") return <LrpHeader count={totalQuantity} />;
  return <HouseHeader count={totalQuantity} />;
}
