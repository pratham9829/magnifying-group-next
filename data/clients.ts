export type Sector =
  | "Industry & manufacturing"
  | "Food & beverages"
  | "Government & PSU"
  | "Education"
  | "Banking"
  | "Hospitality"
  | "Technology";

export type Client = {
  name: string;
  /** Optional clarifying line under the name. */
  detail?: string;
  sector: Sector;
  /**
   * Logo path under /public. Drop the client's logo into /public/images/clients/
   * and set it here; until then a monogram badge is shown.
   */
  logo?: string;
  /** Short initials for the monogram fallback (defaults to the first letters of the name). */
  initials?: string;
};

export const sectorBlurb: Record<Sector, string> = {
  "Industry & manufacturing": "Plant and office IT, networking, CCTV and electronics for factories and industrial units.",
  "Food & beverages": "IT systems, surveillance and electronics for food and beverage plants and offices.",
  "Government & PSU": "Computers, networking, surveillance and electronics supplied to government offices and public-sector units.",
  Education: "Computer labs, classroom electronics and campus networks for colleges.",
  Banking: "IT hardware, electronics and security systems for bank branches.",
  Hospitality: "Guest Wi-Fi, TVs, CCTV and back-office IT for hotels.",
  Technology: "Workstations, networking and IT infrastructure for technology companies.",
};

export const clients: Client[] = [
  { name: "DCM Shriram", detail: "Kota", sector: "Industry & manufacturing", initials: "DS" },
  { name: "Sudarshan Industries", sector: "Industry & manufacturing", initials: "SI" },
  { name: "Shiv Edibles", sector: "Food & beverages", initials: "SE" },
  { name: "Kota Fresh", sector: "Food & beverages", initials: "KF" },
  { name: "Pingaksh Beverages Pvt. Ltd.", sector: "Food & beverages", initials: "PB" },
  { name: "NPCL", sector: "Government & PSU", initials: "NP" },
  { name: "DCF MNP Kota", sector: "Government & PSU", initials: "DM" },
  { name: "Project Director, NFC", detail: "Kota, Rawatbhata", sector: "Government & PSU", initials: "NFC" },
  { name: "Government College, Bundi", sector: "Education", initials: "GC" },
  { name: "SBI Bank", detail: "The Krianas", sector: "Banking", logo: "/images/clients/sbi.svg" },
  { name: "Radhika Vilas", detail: "Hotel", sector: "Hospitality", initials: "RV" },
  { name: "Country Inn", detail: "Hotel", sector: "Hospitality", initials: "CI" },
  { name: "VertexPI Technology Pvt. Ltd.", sector: "Technology", initials: "VP" },
];

export const sectors: Sector[] = Array.from(new Set(clients.map((c) => c.sector)));

export const initialsOf = (c: Client) =>
  c.initials ??
  c.name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
