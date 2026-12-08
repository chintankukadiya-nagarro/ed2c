export const TIMEZONE_LABEL = "IST (UTC+5:30)";

export type ConsultationType = {
  id: string;
  name: string;
  duration: string;
  price: string;
  brands: string[]; // brand keys; empty = all brands
  text: string;
  includes: string[];
};

export const consultationTypes: ConsultationType[] = [
  {
    id: "free-15",
    name: "Free 15-minute consultation",
    duration: "15 min",
    price: "Free",
    brands: [],
    text: "A short video call with a brand expert to understand your concerns and point you to the right products.",
    includes: ["Quick concern review", "Product suggestions", "Routine pointers"],
  },
  {
    id: "hair",
    name: "Hair consultation",
    duration: "30 min",
    price: "Free for members",
    brands: ["kerastase"],
    text: "A detailed look at your scalp and hair type, with a personalised ritual.",
    includes: ["Scalp and hair review", "Personalised ritual", "Salon recommendation"],
  },
  {
    id: "skin",
    name: "Skin consultation",
    duration: "30 min",
    price: "Free for members",
    brands: ["laroche-posay"],
    text: "A conversation about your skin concerns and sensitivities, with a suggested routine.",
    includes: ["Skin concern review", "Sensitivity guidance", "Step-by-step routine"],
  },
];

export const eligibility = [
  "Open to customers aged 18 or over.",
  "One free 15-minute consultation per customer.",
  "You need a device with a camera, microphone and a stable connection.",
  "Consultations are general guidance and not medical advice.",
];

export const bookingSteps = [
  "Choose a consultation type.",
  "Pick a day and a time slot (all times are in IST).",
  "Enter your details and confirm.",
  "Receive confirmation by email, with your video link.",
];

export const days = [
  { id: "mon", label: "Monday", slots: ["10:00", "10:30", "11:00", "14:00", "15:30"], booked: ["10:30"] },
  { id: "tue", label: "Tuesday", slots: ["10:00", "11:30", "12:00", "16:00", "17:30"], booked: ["12:00", "16:00"] },
  { id: "wed", label: "Wednesday", slots: ["09:30", "10:00", "13:00", "15:00", "18:00"], booked: [] },
  { id: "thu", label: "Thursday", slots: ["10:00", "11:00", "14:30", "16:30"], booked: ["11:00"] },
  { id: "fri", label: "Friday", slots: ["10:00", "10:30", "12:30", "15:00", "17:00"], booked: ["15:00", "17:00"] },
];

export const statusSteps = ["Requested", "Confirmed", "Reminder sent", "Completed"];

export const notifications = [
  { when: "Immediately", text: "Booking confirmation by email with your appointment details and video link." },
  { when: "24 hours before", text: "Reminder by email and SMS, with options to reschedule or cancel." },
  { when: "15 minutes before", text: "Reminder with your video join link." },
  { when: "After the call", text: "A summary of recommended products and next steps." },
  { when: "If anything changes", text: "Notification if your slot is rescheduled or cancelled." },
];

export const videoGuidance = [
  "The join button becomes active 10 minutes before your slot.",
  "No app download is needed. The call opens in your browser.",
  "Allow camera and microphone access when asked.",
  "Join from a well-lit place, with your hair or skin clearly visible.",
];