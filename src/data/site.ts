// Company details shown across the site. Placeholder values are marked so they
// can be swapped for the real ones in a single place.
export const SITE = {
  name: "Beri Nyuy Group",
  legalName: "Beri Nyuy Group Limited",
  shortName: "BNG",
  tagline: "Windows, doors and living spaces, made to last.",
  description:
    "Beri Nyuy Group designs, manufactures and installs premium windows, doors, conservatories, garage doors and roofline for homes that deserve better.",
  // PLACEHOLDER contact details — replace with the real ones.
  phone: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  email: "hello@berinyuygroup.com",
  supportEmail: "support@berinyuygroup.com",
  address: "Head office address to be confirmed",
  hours: [
    { days: "Monday – Friday", time: "8:00 – 18:00" },
    { days: "Saturday", time: "9:00 – 16:00" },
    { days: "Sunday", time: "Closed" },
  ],
  social: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
} as const;

export const ANNOUNCEMENTS = [
  "Free, no-obligation design consultation on every project",
  "Ask about flexible finance options when you request a quote",
  "Try our product visualiser — design your door in minutes",
];
