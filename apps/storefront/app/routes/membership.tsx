import { useState } from "react";
import { Link } from "react-router";

import { brandNameFromMatches } from "~/lib/brand";
import {
  POINT_VALUE,
  benefits,
  categoryRewards,
  earnRules,
  earnTiers,
  eligibility,
  faqs,
  redeemRules,
  sampleMember,
} from "~/lib/membership";
import { formatPageTitle } from "~/lib/storefront-shop";

import type { Route } from "./+types/membership";

export function meta({ matches }: Route.MetaArgs) {
  return [{ title: formatPageTitle("Membership", brandNameFromMatches(matches)) }];
}

const inputClass = "border-border min-h-11 w-full border bg-transparent px-4 text-sm";
const h2Class = "mb-4 text-xs font-semibold tracking-[0.16em] uppercase";

export default function Membership() {
  const [lookedUp, setLookedUp] = useState(false);
  const [registered, setRegistered] = useState(false);

  return (
    <main id="main-content" tabIndex={-1} className="max-w-page px-margin mx-auto w-full flex-1 py-16">
      {/* Overview */}
      <header className="mb-14 max-w-2xl">
        <h1 className="type-display">Membership</h1>
        <p className="mt-4 text-lg">One account, one points balance, across every brand.</p>
        <p className="text-on-surface-secondary mt-4">
          Earn points on every eligible order and redeem them on any of our brand sites. {POINT_VALUE}.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#join" className="rounded-button button-primary inline-flex h-11 items-center px-5 text-sm no-underline">
            Join now
          </a>
          <a href="#lookup" className="rounded-button border-border inline-flex h-11 items-center border px-5 text-sm no-underline">
            Check my membership
          </a>
        </div>
      </header>

      {/* Points + earn tiers */}
      <section aria-labelledby="earn" className="mb-14">
        <h2 id="earn" className={h2Class}>How you earn</h2>
        <p className="mb-6 text-sm">
          <strong>{POINT_VALUE}.</strong> Your points are worth more when you shop across brands.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {earnTiers.map((tier) => (
            <article key={tier.rate} className="border-border border p-6">
              <p className="text-4xl font-medium">{tier.rate}</p>
              <h3 className="mt-2 text-base font-medium">{tier.title}</h3>
              <p className="text-on-surface-secondary mt-2 text-sm">{tier.text}</p>
              <p className="mt-4 text-xs font-semibold">{tier.example}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Hair and skin */}
      <section aria-labelledby="categories" className="mb-14">
        <h2 id="categories" className={h2Class}>Hair and skin rewards</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {categoryRewards.map((item) => (
            <article key={item.category} className="border-border border p-6">
              <h3 className="text-base font-medium">
                {item.category} <span className="text-on-surface-secondary text-sm">· {item.brands}</span>
              </h3>
              <p className="text-on-surface-secondary mt-2 text-sm">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Benefits + eligibility */}
      <section aria-labelledby="benefits" className="mb-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 id="benefits" className={h2Class}>Member benefits</h2>
          <ul role="list" className="list-disc space-y-2 pl-5 text-sm">
            {benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={h2Class}>Eligibility</h2>
          <ul role="list" className="list-disc space-y-2 pl-5 text-sm">
            {eligibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rules */}
      <section aria-labelledby="rules" className="mb-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 id="rules" className={h2Class}>Earning rules</h2>
          <ul role="list" className="list-disc space-y-2 pl-5 text-sm">
            {earnRules.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={h2Class}>Redemption rules</h2>
          <ul role="list" className="list-disc space-y-2 pl-5 text-sm">
            {redeemRules.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Join + lookup */}
      <section className="mb-14 grid gap-10 md:grid-cols-2">
        <form
          id="join"
          className="border-border grid content-start gap-3 border p-6"
          onSubmit={(event) => {
            event.preventDefault();
            setRegistered(true);
          }}
        >
          <h2 className={h2Class}>Join the programme</h2>
          <label className="sr-only" htmlFor="join-name">Full name</label>
          <input id="join-name" type="text" placeholder="Full name" className={inputClass} />
          <label className="sr-only" htmlFor="join-email">Email address</label>
          <input id="join-email" type="email" placeholder="Email address" className={inputClass} />
          <label className="sr-only" htmlFor="join-phone">Mobile number</label>
          <input id="join-phone" type="tel" placeholder="Mobile number" className={inputClass} />
          <label className="flex items-start gap-2 text-xs">
            <input type="checkbox" className="mt-0.5" />
            <span>
              I agree to the <Link to="/policies/loyalty-programme-terms" className="underline">loyalty programme terms</Link>.
            </span>
          </label>
          <button type="submit" className="rounded-button button-primary h-11 px-5 text-sm">
            Register
          </button>
          {registered ? (
            <p role="status" className="text-on-surface-secondary text-xs">
              Demo only: no account was created. In production, registration uses your store account.
            </p>
          ) : null}
        </form>

        <form
          id="lookup"
          className="border-border grid content-start gap-3 border p-6"
          onSubmit={(event) => {
            event.preventDefault();
            setLookedUp(true);
          }}
        >
          <h2 className={h2Class}>Already a member?</h2>
          <p className="text-on-surface-secondary text-sm">Enter the email on your account to find your membership.</p>
          <label className="sr-only" htmlFor="lookup-email">Email address</label>
          <input id="lookup-email" type="email" placeholder="Email address" className={inputClass} />
          <button type="submit" className="rounded-button border-border h-11 border px-5 text-sm">
            Find my membership
          </button>
          <p className="text-on-surface-secondary text-xs">
            Or <Link to="/account" className="underline">sign in to your account</Link>.
          </p>
        </form>
      </section>

      {/* Balance / membership info */}
      {lookedUp ? (
        <section aria-labelledby="balance" className="border-border mb-14 border p-6" aria-live="polite">
          <h2 id="balance" className={h2Class}>Your membership (sample)</h2>
          <dl className="grid gap-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-on-surface-secondary text-xs">Member</dt>
              <dd className="mt-1">{sampleMember.name}</dd>
              <dd className="text-on-surface-secondary text-xs">{sampleMember.email}</dd>
            </div>
            <div>
              <dt className="text-on-surface-secondary text-xs">Points balance</dt>
              <dd className="mt-1 text-2xl font-medium">{sampleMember.balance.toLocaleString("en-IN")}</dd>
              <dd className="text-on-surface-secondary text-xs">Worth ₹{sampleMember.balance.toLocaleString("en-IN")}</dd>
            </div>
            <div>
              <dt className="text-on-surface-secondary text-xs">Member since</dt>
              <dd className="mt-1">{sampleMember.since}</dd>
              <dd className="text-on-surface-secondary text-xs">{sampleMember.nextExpiry}</dd>
            </div>
            <div>
              <dt className="text-on-surface-secondary text-xs">Brands shopped</dt>
              <dd className="mt-1">{sampleMember.brandsShopped.join(", ")}</dd>
              <dd className="text-on-surface-secondary text-xs">Earning 10% rewards</dd>
            </div>
          </dl>
          <p className="text-on-surface-secondary mt-4 text-xs">
            Sample data for the demo. A real balance would come from your store account.
          </p>
        </section>
      ) : null}

      {/* FAQs */}
      <section aria-labelledby="faqs" className="mb-10 max-w-3xl">
        <h2 id="faqs" className={h2Class}>Frequently asked questions</h2>
        <div className="border-border divide-border divide-y border-y">
          {faqs.map((item) => (
            <details key={item.q} className="py-4">
              <summary className="cursor-pointer text-sm font-medium">{item.q}</summary>
              <p className="text-on-surface-secondary mt-2 text-sm">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm">
          Read the full <Link to="/policies/loyalty-programme-terms" className="underline">loyalty programme terms</Link>.
        </p>
      </section>

      {/* <p className="text-on-surface-secondary text-xs">
        Demonstration content only. Rates, rules and member details are sample data for a demo storefront.
      </p> */}
    </main>
  );
}