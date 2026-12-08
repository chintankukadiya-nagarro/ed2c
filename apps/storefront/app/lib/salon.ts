export type Salon = {
  id: string;
  name: string;
  address: string;
  city: string;
  pincode: string;
  phone: string;
  hours: string;
  services: string[];
  // Pin position on the static map placeholder, in percent
  pin: { x: number; y: number };
};

export const salons: Salon[] = [
  {
    id: "sample-salon-1",
    name: "Maison Lumière Salon & Spa",
    address: "12 Park Avenue, Central Plaza",
    city: "Mumbai",
    pincode: "400001",
    phone: "+91 00000 00001",
    hours: "Mon–Sat 10:00–20:00, Sun 11:00–18:00",
    services: ["Hair diagnosis", "Signature hair ritual", "Colour and gloss", "Scalp treatment"],
    pin: { x: 30, y: 38 },
  },
  {
    id: "sample-salon-2",
    name: "Atelier Belle Hair Studio",
    address: "45 Residency Road, Block B",
    city: "Bengaluru",
    pincode: "560025",
    phone: "+91 00000 00002",
    hours: "Daily 10:00–21:00",
    services: ["Hair diagnosis", "Keratin smoothing", "Styling and blow-dry"],
    pin: { x: 62, y: 28 },
  },
  {
    id: "sample-salon-3",
    name: "Éclat Salon",
    address: "8 Connaught Lane, Ground Floor",
    city: "New Delhi",
    pincode: "110001",
    phone: "+91 00000 00003",
    hours: "Mon–Sun 10:00–19:30",
    services: ["Hair diagnosis", "Signature hair ritual", "Scalp treatment", "Bridal styling"],
    pin: { x: 48, y: 62 },
  },
  {
    id: "sample-salon-4",
    name: "The Hair Gallery",
    address: "21 Lake View Road, Level 2",
    city: "Hyderabad",
    pincode: "500034",
    phone: "+91 00000 00004",
    hours: "Tue–Sun 10:30–20:30",
    services: ["Colour and gloss", "Styling and blow-dry", "Hair diagnosis"],
    pin: { x: 74, y: 70 },
  },
];

export const mapsDirectionsUrl = (s: Salon) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${s.name}, ${s.address}, ${s.city} ${s.pincode}`,
  )}`;