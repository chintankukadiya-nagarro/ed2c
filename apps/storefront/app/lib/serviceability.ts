export type Serviceability =
  | { status: "invalid" }
  | { status: "unserviceable"; pincode: string }
  | { status: "serviceable"; pincode: string; city: string; standard: string; express: string | null };

// Demo rules keyed by the first 3 digits of the pincode
const METROS: Record<string, string> = {
  "110": "New Delhi",
  "400": "Mumbai",
  "560": "Bengaluru",
  "500": "Hyderabad",
  "600": "Chennai",
  "700": "Kolkata",
};

// Prefixes treated as non-serviceable in the demo
const UNSERVICEABLE = ["193", "194", "737", "790", "744"];

export function checkPincode(raw: string): Serviceability {
  const pincode = raw.trim();
  if (!/^[1-9][0-9]{5}$/.test(pincode)) return { status: "invalid" };

  const prefix = pincode.slice(0, 3);
  if (UNSERVICEABLE.includes(prefix)) return { status: "unserviceable", pincode };

  const metro = METROS[prefix];
  if (metro) {
    return { status: "serviceable", pincode, city: metro, standard: "2 to 4 working days", express: "Next working day" };
  }
  return { status: "serviceable", pincode, city: "your area", standard: "4 to 7 working days", express: null };
}