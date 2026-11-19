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
  /** Background behind the logo (default white). Use for logos with white text or their own solid background. */
  plate?: string;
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
  { name: "DCM Shriram", detail: "Kota", sector: "Industry & manufacturing", logo: "/images/clients/dcm-shriram.png", plate: "#0090C9" },
  { name: "Sudarshan Industries", sector: "Industry & manufacturing", logo: "/images/clients/sudarshan.png" },
  { name: "Shiv Edibles", detail: "Shiv Group Industries", sector: "Food & beverages", logo: "/images/clients/shiv-group.png" },
  { name: "Kota Fresh", detail: "Dairy", sector: "Food & beverages", logo: "/images/clients/kota-fresh.webp" },
  { name: "Pingaksh Beverages Pvt. Ltd.", sector: "Food & beverages", logo: "/images/clients/pingaksh.jpg" },
  { name: "NPCL", detail: "Noida Power Company Limited", sector: "Government & PSU", logo: "/images/clients/npcl.png" },
  { name: "DCF MNP Kota", detail: "Forest Department, Govt. of Rajasthan", sector: "Government & PSU", logo: "/images/clients/rajasthan-forest-dept.jpg" },
  { name: "Project Director, NFC", detail: "Kota, Rawatbhata", sector: "Government & PSU", logo: "/images/clients/nfc.png", plate: "#000000" },
  { name: "Government Medical College, Bundi", sector: "Education", logo: "/images/clients/gmc-bundi.png", plate: "#000000" },
  { name: "SBI Bank", sector: "Banking", logo: "/images/clients/sbi.svg" },
  { name: "Radhika Vilas", detail: "Hotel", sector: "Hospitality", logo: "/images/clients/radhika-vilas.jpg", plate: "#3C001A" },
  { name: "Country Inn", detail: "Hotel", sector: "Hospitality", logo: "/images/clients/country-inn.jpg" },
  { name: "VertexPI Technology Pvt. Ltd.", sector: "Technology", logo: "/images/clients/vertexpi.png" },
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
