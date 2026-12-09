import { useState } from "react";

import { useBrand } from "~/lib/brand";
import { mapsDirectionsUrl, salons } from "../lib/salon";

export function meta() {
  return [{ title: "Find a salon" }];
}

export default function SalonFinderPage() {
  const brand = useBrand();
  const [selectedId, setSelectedId] = useState(salons[0].id);
  const selected = salons.find((s) => s.id === selectedId) ?? salons[0];

  return (
    <main className="max-w-page px-margin mx-auto py-14">
      <header className="mb-8">
        <h1 className="text-3xl font-medium">Find a {brand.name} salon</h1>
        <p className="mt-2 text-sm opacity-70">
          Discover a salon near you for expert advice, diagnosis and signature treatments.
        </p>
      </header>

      {/* Search (static: UI only) */}
      <form
        role="search"
        aria-label="Search salons"
        className="mb-8 flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="sr-only" htmlFor="salon-search">
          City or pincode
        </label>
        <input
          id="salon-search"
          type="text"
          placeholder="Enter city or pincode"
          className="min-h-11 flex-1 border border-black/30 bg-transparent px-4 text-sm"
        />
        <button
          type="submit"
          className="h-11 bg-black px-8 text-xs font-semibold tracking-[0.14em] text-white uppercase"
        >
          Search
        </button>
        <button type="button" className="h-11 border border-black/30 px-6 text-xs tracking-[0.14em] uppercase">
          Use my location
        </button>
      </form>

      <p className="mb-4 text-sm opacity-70" aria-live="polite">
        {salons.length} salons found
      </p>

      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        {/* Salon list */}
        <ul role="list" className="grid content-start gap-4">
          {salons.map((salon) => {
            const active = salon.id === selected.id;
            return (
              <li key={salon.id}>
                <article
                  className={`border p-5 ${active ? "border-black" : "border-black/15"}`}
                  aria-current={active ? "true" : undefined}
                >
                  <h2 className="text-base font-medium">
                    <button type="button" onClick={() => setSelectedId(salon.id)} className="text-left">
                      {salon.name}
                    </button>
                  </h2>
                  <address className="mt-2 text-sm not-italic opacity-80">
                    {salon.address}
                    <br />
                    {salon.city} {salon.pincode}
                  </address>
                  <p className="mt-2 text-sm">
                    <a href={`tel:${salon.phone.replaceAll(" ", "")}`} className="underline">
                      {salon.phone}
                    </a>
                  </p>
                  <p className="mt-1 text-xs opacity-60">{salon.hours}</p>
                  <div className="mt-4 flex gap-4 text-xs font-semibold tracking-[0.12em] uppercase">
                    <button type="button" onClick={() => setSelectedId(salon.id)} className="underline">
                      View details
                    </button>
                    <a href={mapsDirectionsUrl(salon)} target="_blank" rel="noopener noreferrer" className="underline">
                      Get directions
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Map + details */}
        <div className="grid content-start gap-6">
          <div
            className="relative h-80 overflow-hidden border border-black/15 bg-black/5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
            role="img"
            aria-label={`Map preview showing ${selected.name}`}
          >
            {salons.map((salon) => (
              <button
                key={salon.id}
                type="button"
                onClick={() => setSelectedId(salon.id)}
                aria-label={salon.name}
                className={`absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white ${
                  salon.id === selected.id ? "scale-125 bg-black" : "bg-black/50"
                }`}
                style={{ left: `${salon.pin.x}%`, top: `${salon.pin.y}%` }}
              />
            ))}
            <span className="absolute bottom-2 left-3 text-xs opacity-60">Map preview (static demo)</span>
          </div>

          <section aria-labelledby="salon-details" className="border border-black/15 p-6">
            <h2 id="salon-details" className="text-xl font-medium">
              {selected.name}
            </h2>
            <address className="mt-2 text-sm not-italic opacity-80">
              {selected.address}, {selected.city} {selected.pincode}
            </address>
            <p className="mt-1 text-sm">{selected.phone}</p>
            <p className="mt-1 text-xs opacity-60">{selected.hours}</p>

            <h3 className="mt-5 mb-2 text-xs font-semibold tracking-[0.16em] uppercase">Available services</h3>
            <ul role="list" className="flex flex-wrap gap-2">
              {selected.services.map((service) => (
                <li key={service} className="border border-black/20 px-3 py-1 text-xs">
                  {service}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs opacity-60">
              Services shown are sample data. In production these come from the external salon system.
            </p>

            <a
              href={mapsDirectionsUrl(selected)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center bg-black px-8 text-xs font-semibold tracking-[0.14em] text-white uppercase no-underline"
            >
              Get directions
            </a>
          </section>
        </div>
      </div>

      {/* <p className="mt-10 text-xs opacity-60">
        Demonstration content only. Salon names, addresses and phone numbers are fictional.
      </p> */}
    </main>
  );
}