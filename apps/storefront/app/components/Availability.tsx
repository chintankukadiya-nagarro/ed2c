import { useState } from "react";

import { checkPincode } from "~/lib/serviceability";
import { usePincode } from "~/lib/use-pincode";

/** Pincode check with a delivery result. Used on the PDP. */
export function ServiceabilityCheck({ availableForSale = true }: { availableForSale?: boolean }) {
  const { pincode, setPincode } = usePincode();
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const value = submitted ? input : input || pincode;
  const result = value ? checkPincode(value) : null;

  return (
    <div className="grid gap-2 text-sm">
      <form
        className="flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          if (checkPincode(input).status !== "invalid") setPincode(input.trim());
        }}
      >
        <label className="sr-only" htmlFor="pincode">Pincode</label>
        <input
          id="pincode"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter pincode"
          value={input || (submitted ? "" : pincode)}
          onChange={(event) => {
            setSubmitted(false);
            setInput(event.target.value.replace(/\D/g, ""));
          }}
          className="min-h-11 min-w-0 flex-1"
        />
        <button type="submit" className="rounded-button border-border h-11 border px-4">
          Check
        </button>
      </form>

      <div aria-live="polite">
        {!availableForSale ? (
          <p className="text-critical font-medium">Out of stock. Delivery can't be scheduled.</p>
        ) : submitted && result?.status === "invalid" ? (
          <p className="text-critical">Enter a valid 6-digit pincode.</p>
        ) : result?.status === "unserviceable" ? (
          <p className="text-critical">We don't deliver to {result.pincode} yet.</p>
        ) : result?.status === "serviceable" ? (
          <ul role="list" className="grid gap-1">
            <li className="font-medium">In stock. Delivers to {result.pincode}, {result.city}.</li>
            <li className="text-on-surface-secondary">Standard: {result.standard}</li>
            {result.express ? <li className="text-on-surface-secondary">Express: {result.express}</li> : null}
          </ul>
        ) : (
          <p className="text-on-surface-secondary text-xs">Enter your pincode to check delivery.</p>
        )}
      </div>
      <p className="text-on-surface-secondary text-xs">Sample delivery rules for the demo.</p>
    </div>
  );
}

/** Small badge for search result cards and listings. */
export function AvailabilityBadge({ availableForSale }: { availableForSale: boolean }) {
  const { pincode } = usePincode();
  const result = pincode ? checkPincode(pincode) : null;

  let label = availableForSale ? "In stock" : "Out of stock";
  let tone = availableForSale ? "text-on-surface-secondary" : "text-critical";

  if (availableForSale && result?.status === "serviceable") {
    label = `Delivers to ${result.pincode}`;
  } else if (availableForSale && result?.status === "unserviceable") {
    label = `Not deliverable to ${result.pincode}`;
    tone = "text-critical";
  }

  return (
    <p className={`mt-1 text-xs ${tone}`} data-availability>
      {label}
    </p>
  );
}

/** Compact pincode bar for listing pages. Updates every AvailabilityBadge on the page. */
export function PincodeBar() {
  const { pincode, setPincode } = usePincode();
  const [invalid, setInvalid] = useState(false);
  const result = pincode ? checkPincode(pincode) : null;

  return (
    <div className="border-border mb-8 grid gap-2 border p-4 text-sm" data-testid="pincode-bar">
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const value = String(new FormData(event.currentTarget).get("pincode") ?? "").trim();
          if (checkPincode(value).status === "invalid") {
            setInvalid(true);
            return;
          }
          setInvalid(false);
          setPincode(value);
        }}
      >
        <label htmlFor="search-pincode" className="font-medium">
          Delivering to
        </label>
        <input
          key={pincode}
          id="search-pincode"
          name="pincode"
          inputMode="numeric"
          maxLength={6}
          defaultValue={pincode}
          placeholder="Enter pincode"
          className="min-h-11 w-40"
        />
        <button type="submit" className="rounded-button border-border h-11 border px-4">
          Check
        </button>
        {pincode ? (
          <button
            type="button"
            className="text-on-surface-secondary h-11 px-2 underline underline-offset-4"
            onClick={() => {
              setInvalid(false);
              setPincode("");
            }}
          >
            Clear
          </button>
        ) : null}
      </form>

      <div aria-live="polite" className="text-xs">
        {invalid ? (
          <p className="text-critical">Enter a valid 6-digit pincode.</p>
        ) : result?.status === "serviceable" ? (
          <p className="text-on-surface-secondary">
            Delivers to {result.pincode}, {result.city}. Standard: {result.standard}
            {result.express ? `. Express: ${result.express}` : ""}.
          </p>
        ) : result?.status === "unserviceable" ? (
          <p className="text-critical">We don't deliver to {result.pincode} yet.</p>
        ) : (
          <p className="text-on-surface-secondary">
            Enter your pincode to see delivery on every result. Sample rules for the demo.
          </p>
        )}
      </div>
    </div>
  );
}