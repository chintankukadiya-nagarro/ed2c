import { useState } from "react";
import { Link } from "react-router";

import { useBrand, brandNameFromMatches } from "~/lib/brand";
import {
  TIMEZONE_LABEL,
  bookingSteps,
  consultationTypes,
  days,
  eligibility,
  notifications,
  statusSteps,
  videoGuidance,
} from "~/lib/consultation";
import { formatPageTitle } from "~/lib/storefront-shop";

import type { Route } from "./+types/consultation";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: formatPageTitle("Consultation", brandNameFromMatches(matches)) }];
}

const inputClass = "border-border min-h-11 w-full border bg-transparent px-4 text-sm";
const h2Class = "mb-4 text-xs font-semibold tracking-[0.16em] uppercase";

export default function Consultation() {
  const brand = useBrand();
  const types = consultationTypes.filter((t) => t.brands.length === 0 || t.brands.includes(brand.key));

  const [typeId, setTypeId] = useState(types[0].id);
  const [dayId, setDayId] = useState(days[0].id);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [name, setName] = useState("");

  const type = types.find((t) => t.id === typeId) ?? types[0];
  const day = days.find((d) => d.id === dayId) ?? days[0];

  return (
    <main id="main-content" tabIndex={-1} className="max-w-page px-margin mx-auto w-full flex-1 py-16">
      {/* Overview */}
      <header className="mb-14 max-w-2xl">
        <h1 className="type-display">Expert consultation</h1>
        <p className="mt-4 text-lg">Talk with a {brand.name} expert, face to face on video.</p>
        <p className="text-on-surface-secondary mt-4">
          Start with a free 15-minute consultation. All times are shown in {TIMEZONE_LABEL}.
        </p>
        <a href="#book" className="rounded-button button-primary mt-6 inline-flex h-11 items-center px-5 text-sm no-underline">
          Book a consultation
        </a>
      </header>

      {/* Types */}
      <section aria-labelledby="types" className="mb-14">
        <h2 id="types" className={h2Class}>Consultation types</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {types.map((t) => (
            <article key={t.id} className="border-border border p-6">
              <p className="text-on-surface-secondary text-xs">{t.duration}</p>
              <h3 className="mt-1 text-base font-medium">{t.name}</h3>
              <p className="mt-1 text-sm font-semibold">{t.price}</p>
              <p className="text-on-surface-secondary mt-3 text-sm">{t.text}</p>
              <ul role="list" className="mt-4 list-disc space-y-1 pl-5 text-sm">
                {t.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Eligibility + how it works */}
      <section className="mb-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className={h2Class}>Eligibility</h2>
          <ul role="list" className="list-disc space-y-2 pl-5 text-sm">
            {eligibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={h2Class}>How booking works</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            {bookingSteps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Booking */}
      <section id="book" aria-labelledby="book-title" className="mb-14">
        <h2 id="book-title" className={h2Class}>Book your slot</h2>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="grid content-start gap-8">
            {/* Type selection */}
            <fieldset>
              <legend className="mb-2 text-sm font-medium">1. Consultation type</legend>
              <div className="flex flex-wrap gap-2">
                {types.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={t.id === typeId}
                    onClick={() => setTypeId(t.id)}
                    className={`rounded-button h-11 border px-4 text-sm ${
                      t.id === typeId ? "button-primary" : "border-border"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Day */}
            <fieldset>
              <legend className="mb-2 text-sm font-medium">2. Day</legend>
              <div className="flex flex-wrap gap-2">
                {days.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={d.id === dayId}
                    onClick={() => {
                      setDayId(d.id);
                      setSlot(null);
                    }}
                    className={`rounded-button h-11 border px-4 text-sm ${
                      d.id === dayId ? "button-primary" : "border-border"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Slots */}
            <fieldset>
              <legend className="mb-2 text-sm font-medium">3. Time ({TIMEZONE_LABEL})</legend>
              <div className="flex flex-wrap gap-2">
                {day.slots.map((time) => {
                  const taken = day.booked.includes(time);
                  return (
                    <button
                      key={time}
                      type="button"
                      disabled={taken}
                      aria-pressed={slot === time}
                      onClick={() => setSlot(time)}
                      className={`rounded-button h-11 min-w-24 border px-4 text-sm disabled:line-through disabled:opacity-40 ${
                        slot === time ? "button-primary" : "border-border"
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
              <p className="text-on-surface-secondary mt-2 text-xs">Struck-through times are already booked.</p>
            </fieldset>

            {/* Details */}
            <form
              className="border-border grid gap-3 border p-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (slot) setConfirmed(true);
              }}
            >
              <h3 className="text-sm font-medium">4. Your details</h3>
              <label className="sr-only" htmlFor="c-name">Full name</label>
              <input id="c-name" className={inputClass} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
              <label className="sr-only" htmlFor="c-email">Email address</label>
              <input id="c-email" type="email" className={inputClass} placeholder="Email address" />
              <label className="sr-only" htmlFor="c-phone">Mobile number</label>
              <input id="c-phone" type="tel" className={inputClass} placeholder="Mobile number" />
              <label className="sr-only" htmlFor="c-concern">What would you like to discuss?</label>
              <textarea id="c-concern" rows={3} className={`${inputClass} py-3`} placeholder="What would you like to discuss?" />
              <label className="flex items-start gap-2 text-xs">
                <input type="checkbox" className="mt-0.5" />
                <span>
                  I agree to the <Link to="/policies/consultation-terms" className="underline">consultation terms and disclaimers</Link>.
                </span>
              </label>
              <button
                type="submit"
                disabled={!slot}
                className="rounded-button button-primary h-11 px-5 text-sm disabled:opacity-50"
              >
                {slot ? "Confirm booking" : "Select a time to continue"}
              </button>
            </form>
          </div>

          {/* Summary */}
          <aside aria-label="Booking summary" className="border-border h-fit border p-6 lg:sticky lg:top-24">
            <h3 className={h2Class}>Your booking</h3>
            <dl className="grid gap-3 text-sm">
              <div>
                <dt className="text-on-surface-secondary text-xs">Type</dt>
                <dd>{type.name}</dd>
              </div>
              <div>
                <dt className="text-on-surface-secondary text-xs">Duration</dt>
                <dd>{type.duration}</dd>
              </div>
              <div>
                <dt className="text-on-surface-secondary text-xs">Day and time</dt>
                <dd>{slot ? `${day.label}, ${slot} IST` : "Not selected yet"}</dd>
              </div>
              <div>
                <dt className="text-on-surface-secondary text-xs">Price</dt>
                <dd>{type.price}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Confirmation, status and video access */}
      {confirmed && slot ? (
        <section aria-labelledby="confirmation" aria-live="polite" className="border-border mb-14 border p-6">
          <h2 id="confirmation" className={h2Class}>Booking confirmed (sample)</h2>
          <p className="text-sm">
            {name ? `Thank you, ${name}.` : "Thank you."} Your {type.name.toLowerCase()} is booked.
          </p>

          <dl className="mt-6 grid gap-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-on-surface-secondary text-xs">Reference</dt>
              <dd className="mt-1">CONS-DEMO-1042</dd>
            </div>
            <div>
              <dt className="text-on-surface-secondary text-xs">When</dt>
              <dd className="mt-1">{day.label}, {slot} IST</dd>
            </div>
            <div>
              <dt className="text-on-surface-secondary text-xs">Duration</dt>
              <dd className="mt-1">{type.duration}</dd>
            </div>
            <div>
              <dt className="text-on-surface-secondary text-xs">Status</dt>
              <dd className="mt-1 font-semibold">Confirmed</dd>
            </div>
          </dl>

          <ol className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs" aria-label="Appointment status">
            {statusSteps.map((step, index) => (
              <li key={step} className={index <= 1 ? "font-semibold" : "text-on-surface-secondary"}>
                {index <= 1 ? "● " : "○ "}
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" disabled className="rounded-button button-primary h-11 px-5 text-sm opacity-50">
              Join video consultation
            </button>
            <button type="button" className="rounded-button border-border h-11 border px-5 text-sm">Reschedule</button>
            <button type="button" className="rounded-button border-border h-11 border px-5 text-sm" onClick={() => setConfirmed(false)}>
              Cancel
            </button>
          </div>
          {/* <p className="text-on-surface-secondary mt-3 text-xs">
            Demo only: no booking was made and no email was sent. The join button activates 10 minutes before the slot.
          </p> */}
        </section>
      ) : null}

      {/* Video access + notifications */}
      <section className="mb-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className={h2Class}>Video consultation access</h2>
          <ul role="list" className="list-disc space-y-2 pl-5 text-sm">
            {videoGuidance.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={h2Class}>Notifications you will receive</h2>
          <ul role="list" className="divide-border border-border divide-y border-y text-sm">
            {notifications.map((item) => (
              <li key={item.when} className="py-3">
                <span className="font-medium">{item.when}</span>
                <span className="text-on-surface-secondary block">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* <p className="text-on-surface-secondary text-xs">
        Demonstration content only. Slots, references and statuses are sample data. Consultations are general guidance and not medical advice.
      </p> */}
    </main>
  );
}