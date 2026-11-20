export type Branch = {
  slug: string;
  type: string;
  name: string;
  tagline: string;
  /** One-line summary used on the branch listing card. */
  summary: string;
  address: string[];
  phones: string[];
  email?: string;
  /** Cover photo shown in the branch page hero and on the listing card. Omit to fall back to the logo plate. */
  cover?: { src: string; alt: string; position?: string };
  logo: { src: string; alt: string; plate: "dark" | "light" };
  /** Exact map pin, when known. Otherwise the map searches by name + address. */
  coords?: { lat: number; lng: number };
  about: string[];
  /** Brands available at this location, shown as chips. */
  brands?: string[];
  /** "Products we stock" (or, for the warehouse, what is handled there). */
  categoriesTitle: string;
  categories: { title: string; text: string; items: string[]; brands?: string[] }[];
  /** "Services at this branch" */
  highlights: { title: string; text: string }[];
  visitFor: string[];
};

const groupLogo = { src: "/images/site/logo.png", alt: "Magnifying Group", plate: "dark" } as const;

export const branches: Branch[] = [
  {
    slug: "magnifying-tower",
    type: "Head office",
    name: "Magnifying Tower",
    tagline:
      "Our head office and central inventory hub for Microtek power backup, batteries, Godrej safes and lockers, and commercial TVs from LG, Samsung and Onida.",
    summary: "Head office and central stock for Microtek, batteries, Godrej safes and commercial TVs.",
    address: ["64, New Grain Mandi,", "Kota (Raj.) 324007"],
    phones: ["9252252525"],
    email: "enquiry@magnifyinggroup.com",
    cover: { src: "/images/branches/magnifying-tower.jpg", alt: "Magnifying Tower building, Kota", position: "center 8%" },
    logo: groupLogo,
    coords: { lat: 25.1649272, lng: 75.8580436 },
    about: [
      "Magnifying Tower at New Grain Mandi is the head office of Magnifying Group. Since 2013, our leadership, sales, accounts and project teams have run the business from here, serving homes, shops, offices, institutions and hotels across Kota and Rajasthan.",
      "The Tower is also our central inventory hub. It holds our main stock of Microtek inverters and UPS systems, inverter and UPS batteries, Godrej safes and lockers, and commercial TVs from LG, Samsung and Onida. Dealers, institutions and project clients can see products, check availability and place bulk orders in one visit.",
      "Whether you need power backup for a single home, secure lockers for a jewellery shop, or a few hundred commercial TVs for a hotel, our head office team handles the quote, supply, installation and after-sales service.",
    ],
    brands: ["Microtek", "Godrej", "LG", "Samsung", "Onida"],
    categoriesTitle: "Products we stock",
    categories: [
      {
        title: "Microtek power backup",
        text: "Reliable power backup for homes, shops and offices, sized to your load.",
        items: ["Home and commercial inverters", "UPS systems", "Inverter and UPS installation"],
        brands: ["Microtek"],
      },
      {
        title: "Batteries",
        text: "Batteries for inverters and UPS systems, with replacement and disposal of old batteries.",
        items: ["Inverter batteries", "UPS batteries", "Battery replacement and exchange"],
      },
      {
        title: "Godrej safes & lockers",
        text: "Certified security storage for homes, jewellers, banks and businesses.",
        items: ["Home lockers", "Commercial and jewellery safes", "Office security storage"],
        brands: ["Godrej"],
      },
      {
        title: "Commercial TVs & displays",
        text: "Commercial-grade TVs for hotels, hospitals, offices, schools and retail.",
        items: ["Hotel and hospitality TVs", "Office and meeting-room displays", "Bulk and project supply"],
        brands: ["LG", "Samsung", "Onida"],
      },
    ],
    highlights: [
      { title: "Bulk & project supply", text: "Volume pricing and planned deliveries for hotels, institutions, dealers and large projects." },
      { title: "Installation & service", text: "Our technicians install inverters, batteries, safes and TVs, and handle warranty service." },
      { title: "Leadership & accounts", text: "Meet management, sign contracts and settle billing and accounts at our head office." },
    ],
    visitFor: [
      "Microtek inverters, UPS systems and batteries",
      "Godrej safes and lockers for home or business",
      "Commercial TVs from LG, Samsung and Onida",
      "Bulk orders, dealer enquiries and project quotations",
      "Accounts, billing and management meetings",
    ],
  },
  {
    slug: "magnifying-solutions",
    type: "Main branch",
    name: "Magnifying Solutions Pvt. Ltd.",
    tagline:
      "Our main branch office and multi-brand showroom, near Jain Mandir. Laptops, desktops, printers, LED and CCTV from leading brands.",
    summary: "Main branch office and multi-brand showroom for laptops, desktops, printers, LED and CCTV.",
    address: ["349, Shopping Center, Near Jain Mandir,", "Kota (Raj.) 324007"],
    phones: ["8387000010", "9252252525"],
    email: "info@magnifyinggroup.com",
    cover: { src: "/images/branches/magnifying-solutions.webp", alt: "Magnifying Solutions Pvt. Ltd. storefront, Shopping Center, Kota", position: "center 20%" },
    logo: groupLogo,
    coords: { lat: 25.1698665, lng: 75.8479927 },
    about: [
      "Magnifying Solutions Pvt. Ltd. at 349, Shopping Center, near Jain Mandir, is the main branch office of Magnifying Group and our multi-brand IT showroom. Most customer sales, service and support for IT products are handled here.",
      "The showroom stocks laptops, desktops, printers, LED displays and CCTV systems from leading brands such as HP and Epson. Products are on display and ready to take home, with honest advice on what suits your needs.",
      "Beyond retail, this branch runs our IT services: computer set-up, CCTV installation, networking, repairs and annual maintenance contracts (AMC) for homes, shops, offices, schools and hotels.",
    ],
    brands: ["HP", "Epson"],
    categoriesTitle: "Products we stock",
    categories: [
      {
        title: "Laptops & desktops",
        text: "Computers for students, home users, professionals and businesses.",
        items: ["Laptops for study, work and business", "Desktops and all-in-ones", "Accessories, upgrades and set-up"],
        brands: ["HP"],
      },
      {
        title: "Printers & consumables",
        text: "Printers for home and office, with genuine inks and toners.",
        items: ["Ink-tank and inkjet printers", "Laser and multifunction printers", "Genuine ink, toner and cartridges"],
        brands: ["HP", "Epson"],
      },
      {
        title: "LED displays",
        text: "Monitors and LED screens for home, office and business use.",
        items: ["Computer monitors", "LED TVs and displays", "Mounting and installation"],
      },
      {
        title: "CCTV & surveillance",
        text: "Complete CCTV systems for homes, shops, offices and institutions.",
        items: ["IP and HD cameras", "DVR/NVR recorders and storage", "Installation and remote viewing set-up"],
      },
    ],
    highlights: [
      { title: "Multi-brand choice", text: "Compare leading brands side by side and pick what fits your needs and budget." },
      { title: "Installation & IT services", text: "Computer set-up, CCTV installation, networking and on-site support." },
      { title: "Service & AMC", text: "Repairs, warranty support and annual maintenance contracts for homes and businesses." },
    ],
    visitFor: [
      "Buying laptops, desktops, printers and LED displays",
      "CCTV cameras and installation",
      "Corporate, school and bulk IT orders",
      "Repairs, warranty and service requests",
      "AMC renewals and new contracts",
    ],
  },
  {
    slug: "godrej-inspired-hub",
    type: "Branch office",
    name: "Godrej Inspired Hub",
    tagline:
      "Our exclusive Godrej brand outlet (EBO) in Mahaveer Nagar, with the full range of Godrej home appliances: TVs, ACs, washing machines, refrigerators and more.",
    summary: "Exclusive Godrej brand outlet (EBO) for TVs, ACs, washing machines, refrigerators and more.",
    address: ["36-B, Mahaveer Nagar-II,", "Kota (Raj.) 324005"],
    phones: ["7374006428"],
    email: "godrejebo@magnifyinggroup.com",
    cover: { src: "/images/branches/godrej-inspired-hub.webp", alt: "Godrej Inspired Hub showroom, Kota", position: "center top" },
    logo: { src: "/images/partners/godrej.png", alt: "Godrej", plate: "light" },
    about: [
      "Godrej Inspired Hub is Magnifying Group's exclusive Godrej brand outlet (EBO) at 36-B, Mahaveer Nagar-II, Kota. It is a dedicated Godrej showroom where you can see, compare and buy the latest Godrej home appliances under one roof.",
      "Our showroom displays Godrej TVs, air conditioners, washing machines, refrigerators and other home appliances. Our trained staff explain features, energy ratings and offers, so you can choose the right model for your home and budget.",
      "Every purchase comes with genuine Godrej products, manufacturer warranty, and delivery, installation and after-sales support from our local team.",
    ],
    brands: ["Godrej"],
    categoriesTitle: "Products we stock",
    categories: [
      {
        title: "Televisions",
        text: "Godrej TVs in a range of screen sizes for living rooms and bedrooms.",
        items: ["LED and smart TVs", "Multiple screen sizes", "Wall-mount installation"],
        brands: ["Godrej"],
      },
      {
        title: "Air conditioners",
        text: "Energy-efficient Godrej ACs for homes and small offices.",
        items: ["Split ACs", "Window ACs", "AC installation and service"],
        brands: ["Godrej"],
      },
      {
        title: "Washing machines",
        text: "Godrej washing machines for every family size.",
        items: ["Fully automatic machines", "Semi-automatic machines", "Demo and installation"],
        brands: ["Godrej"],
      },
      {
        title: "Refrigerators",
        text: "Godrej refrigerators with the capacity and features your kitchen needs.",
        items: ["Single-door refrigerators", "Double-door refrigerators", "Home delivery"],
        brands: ["Godrej"],
      },
      {
        title: "More home appliances",
        text: "Other Godrej appliances for a complete home, on display in store.",
        items: ["Kitchen and home appliances", "Latest launches and offers", "Ask our team for availability"],
        brands: ["Godrej"],
      },
    ],
    highlights: [
      { title: "Exclusive Godrej outlet", text: "A dedicated brand outlet with genuine Godrej products and the latest models on display." },
      { title: "Expert advice", text: "Compare models, energy ratings and offers with help from trained Godrej showroom staff." },
      { title: "Delivery & installation", text: "Home delivery, installation and warranty support, all handled by our local team." },
    ],
    visitFor: [
      "Godrej TVs, ACs, washing machines and refrigerators",
      "Comparing models and current offers",
      "Home delivery and installation",
      "Warranty and after-sales service",
    ],
  },
  {
    slug: "indraprastha-industrial-area",
    type: "Warehouse",
    name: "Indraprastha Industrial Area",
    tagline: "Our factory and warehouse in Indraprastha Industrial Area. It stocks and supplies every Magnifying Group branch and project.",
    summary: "Factory and warehouse that stocks and supplies every branch and project.",
    address: ["H1-514 (E), Indraprastha Industrial Area,", "Road No. 7, Kota (Raj.) 324007"],
    phones: ["8387000010"],
    email: "factory@magnifyinggroup.com",
    cover: { src: "/images/branches/indraprastha-warehouse.jpg", alt: "Magnifying Group factory and warehouse building, Indraprastha Industrial Area, Kota", position: "center 42%" },
    logo: groupLogo,
    about: [
      "Our facility at H1-514 (E), Indraprastha Industrial Area is Magnifying Group's warehouse. Stock for all our branches is received, stored and dispatched from here: IT products, home appliances, power backup, safes and commercial displays.",
      "Keeping large stock close to our customers in Kota means faster deliveries, better availability for bulk orders, and on-schedule supply for hotels, institutions and large projects.",
      "The warehouse is an operations site, not a retail showroom. To buy products, please visit Magnifying Solutions, Magnifying Tower or Godrej Inspired Hub. For vendor deliveries and material pickups, call ahead.",
    ],
    categoriesTitle: "What's handled here",
    categories: [
      {
        title: "Receiving & storage",
        text: "Incoming stock from brands and distributors is checked, recorded and stored safely.",
        items: ["Vendor and distributor deliveries", "Inward checks and stock entry", "Organised, secure storage"],
      },
      {
        title: "Stock for all branches",
        text: "Central inventory that keeps every showroom and office supplied.",
        items: ["IT products, CCTV and printers", "Home appliances and TVs", "Inverters, batteries and safes"],
      },
      {
        title: "Dispatch & delivery",
        text: "Orders are packed and sent to branches, customers and project sites.",
        items: ["Branch replenishment", "Customer and bulk deliveries", "Project site dispatch"],
      },
    ],
    highlights: [
      { title: "Bulk availability", text: "Large stock on hand for bulk, dealer and project orders." },
      { title: "Faster deliveries", text: "Local warehousing keeps delivery times short across Kota and the region." },
      { title: "Project logistics", text: "Planned, phased dispatch for hotels, institutions and large installations." },
    ],
    visitFor: [
      "Vendor and distributor deliveries",
      "Material pickup for confirmed orders",
      "Pre-arranged visits for bulk and project clients",
    ],
  },
];

export const getBranch = (slug: string) => branches.find((b) => b.slug === slug);

export const formatPhone = (p: string) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

const placeQuery = (b: Branch) => `${b.name}, ${b.address.join(" ")}`;

export const directionsUrl = (b: Branch) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery(b))}`;

export const mapEmbedUrl = (b: Branch) => {
  const q = b.coords ? `${b.coords.lat},${b.coords.lng}` : placeQuery(b);
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
};
