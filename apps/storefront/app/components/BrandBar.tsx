export type BrandBarLink = {
  key: string;
  name: string;
  /** Same-origin `/go/<brand>` link, so the bag and sign-in travel with the shopper. */
  href: string;
  active: boolean;
};

function tabClass(key: string, active: boolean) {
  if (!active) return "rounded-full px-3 py-1 text-[#D4D4D4] no-underline hover:text-white";
  if (key === "laroche-posay") return "rounded-full bg-[#0F4C9C] px-3 py-1 text-white no-underline";
  return "rounded-full bg-white px-3 py-1 text-black no-underline";
}

export function BrandBar({ links }: { links: readonly BrandBarLink[] }) {
  return (
    <div className="border-b border-[#2E2E2E] bg-black font-[Archivo,Arial,sans-serif] text-[13px] text-white">
      <div className="mx-auto flex min-h-[42px] max-w-[1440px] flex-wrap items-center gap-4 px-4 py-1.5 md:gap-6 md:px-8">
        <span className="hidden text-white/80 md:inline">Switch brand</span>
        <nav aria-label="Switch brand" className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              data-testid={`brand-link-${link.key}`}
              className={`shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${tabClass(link.key, link.active)}`}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <a href="/diagnostics" className="ml-auto shrink-0 text-white no-underline hover:opacity-80">
          Beauty diagnostics
        </a>
      </div>
    </div>
  );
}
