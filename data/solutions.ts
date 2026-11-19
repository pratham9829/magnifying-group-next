import type { NavLink } from "./navigation";

export type SolutionCard = {
  name: string;
  tagline: string;
  description: string;
  image: string;
  /** Brand logo(s) (paths under /public). When set, the card shows the logo(s) on a white panel instead of `image`. */
  logo?: string | string[];
  /** Brand name shown as text on a white panel, for brands without a usable logo file. */
  wordmark?: string;
  /** Icon panel for service (non-brand) cards. */
  icon?: CardIcon;
};

export type CardIcon =
  | "wrench" | "shield-check" | "clock" | "hotel" | "chart" | "phone" | "cloud"
  | "refresh" | "globe" | "search" | "shield" | "clipboard" | "code"
  | "server" | "monitor" | "printer" | "video" | "tv" | "zap" | "mail" | "wifi"
  | "activity" | "network" | "key" | "bell" | "camera" | "database" | "laptop";

/** Subject icon for each solution, used on the service-page solution covers. */
export const solutionIcon: Record<string, CardIcon> = {
  "server-storage-backup": "server", "computer-systems": "monitor", "printers-scanners": "printer",
  "video-conferencing": "video", "display-projectors": "tv", "power-solutions-ups": "zap",
  "firewall-utm": "shield", "endpoint-protection": "laptop", "email-security": "mail", "security-audit": "clipboard",
  "website-development": "globe", "custom-software": "code", "seo-digital-marketing": "chart", "hosting-maintenance": "server",
  "amc-plans": "wrench", "lan-wi-fi-networking": "wifi", "network-monitoring": "activity", "structured-cabling": "network",
  "access-control": "key", "elv-solutions": "bell", "ip-camera-systems": "camera", "video-management-system": "monitor",
  "backup-disaster-recovery": "database", "cloud-migration": "cloud", "email-collaboration": "mail",
  "guest-wi-fi": "wifi", "hotel-av-iptv": "tv", "pms-server-setup": "hotel",
};
export type Solution = {
  slug: string; title: string; subtitle: string; metaTitle: string; metaDescription: string;
  parent: NavLink; heroImage: string; siblings: NavLink[]; eyebrow: string; heading: string; lead: string;
  cards: SolutionCard[]; related: NavLink[];
};

export const solutions: Solution[] = [
  {
    "slug": "access-control",
    "title": "Access Control",
    "subtitle": "Card, biometric and PIN access for doors, rooms and restricted areas.",
    "metaTitle": "Access Control â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "CCTV Surveillance",
      "href": "/services/cctv"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/CCTV_cameras_in_Mumbai.jpg/960px-CCTV_cameras_in_Mumbai.jpg",
    "siblings": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted access control from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "ZKTeco",
        "tagline": "Biometric and RFID access at scale",
        "description": "Fingerprint, face and card terminals that link doors, attendance and visitor logs in one system. A good fit for offices, back-of-house areas and staff entrances.",
        "image": "/images/sol-access-control-1.jpg",
        "logo": "/images/brands/zkteco.png"
      },
      {
        "name": "Matrix COSEC",
        "tagline": "Made-in-India access and attendance",
        "description": "Door controllers and readers with strong payroll and HR integration. Ideal for multi-site businesses that want access control and time-attendance in one platform.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/83/Intercom_Control_Desk.jpg",
        "logo": "/images/brands/matrix-comsec.png"
      },
      {
        "name": "HID Global",
        "tagline": "Trusted credentials and secure readers",
        "description": "Card readers, mobile credentials and encrypted smart cards for high-security areas such as server rooms, cash offices and executive floors.",
        "image": "/images/sol-access-control-3.jpg",
        "logo": "/images/brands/hid.svg"
      }
    ],
    "related": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ]
  },
  {
    "slug": "amc-plans",
    "title": "AMC Plans",
    "subtitle": "Annual maintenance contracts with scheduled visits and on-call support.",
    "metaTitle": "AMC Plans â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Managed Network & AMC",
      "href": "/services/managed-network-amc"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Network_switches.jpg/960px-Network_switches.jpg",
    "siblings": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ],
    "eyebrow": "What we offer",
    "heading": "Packages built around your business.",
    "lead": "Pick the option that fits today and scale up as you grow â€” we handle the setup, support and reporting.",
    "cards": [
      {
        "name": "Essential AMC",
        "tagline": "Preventive care for small offices",
        "description": "Quarterly health checks, remote helpdesk and on-site visits for desktops, printers and network gear. Built for small offices and shops that need predictable IT costs.",
        "image": "/images/sol-amc-plans-1.jpg",
        "icon": "wrench"
      },
      {
        "name": "Comprehensive AMC",
        "tagline": "Parts, labour and priority response",
        "description": "Covers servers, firewalls, CCTV and Wi-Fi with spare-part support and defined response times, so a single call resolves almost any fault.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/22/Laptop_Repair_Service_Center_at_Volta_PC_Upgrade_%26_Repair.jpg",
        "icon": "shield-check"
      },
      {
        "name": "Hospitality Priority AMC",
        "tagline": "Round-the-clock cover for hotels",
        "description": "Faster on-site response, 24/7 phone support and scheduled audits for PMS servers, guest Wi-Fi, IPTV and CCTV â€” designed for properties that never close.",
        "image": "/images/sol-amc-plans-3.jpg",
        "icon": "clock"
      }
    ],
    "related": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      }
    ]
  },
  {
    "slug": "backup-disaster-recovery",
    "title": "Backup & Disaster Recovery",
    "subtitle": "Automated backups and a tested plan to recover quickly.",
    "metaTitle": "Backup & Disaster Recovery â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cloud Solutions",
      "href": "/services/cloud"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Viglen_blade_servers.jpg/960px-Viglen_blade_servers.jpg",
    "siblings": [
      {
        "name": "Cloud Migration",
        "href": "/solutions/cloud-migration"
      },
      {
        "name": "Email & Collaboration",
        "href": "/solutions/email-collaboration"
      },
      {
        "name": "Backup & Disaster Recovery",
        "href": "/solutions/backup-disaster-recovery"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted backup & disaster recovery from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Veeam",
        "tagline": "Backup that just restores",
        "description": "Image-level backup and fast recovery for virtual and physical servers, with copies kept on-site and in the cloud. Suits businesses running critical apps on VMware or Hyper-V.",
        "image": "/images/sol-backup-disaster-recovery-1.jpg",
        "logo": "/images/brands/veeam.svg"
      },
      {
        "name": "Acronis",
        "tagline": "Backup with built-in cyber protection",
        "description": "Combines backup, anti-ransomware and remote management in one agent. A practical choice for desktops, laptops and small server estates.",
        "image": "/images/sol-backup-disaster-recovery-2.jpg",
        "logo": "/images/brands/acronis.svg"
      },
      {
        "name": "Synology",
        "tagline": "On-premise NAS for local copies",
        "description": "Affordable network storage with snapshots and replication, so you always have a fast local copy of files, CCTV footage and PMS data.",
        "image": "/images/sol-backup-disaster-recovery-3.jpg",
        "logo": "/images/brands/synology.svg"
      }
    ],
    "related": [
      {
        "name": "Cloud Migration",
        "href": "/solutions/cloud-migration"
      },
      {
        "name": "Email & Collaboration",
        "href": "/solutions/email-collaboration"
      }
    ]
  },
  {
    "slug": "cloud-migration",
    "title": "Cloud Migration",
    "subtitle": "A planned, low-disruption move of your apps and data to the cloud.",
    "metaTitle": "Cloud Migration â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cloud Solutions",
      "href": "/services/cloud"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Viglen_blade_servers.jpg/960px-Viglen_blade_servers.jpg",
    "siblings": [
      {
        "name": "Cloud Migration",
        "href": "/solutions/cloud-migration"
      },
      {
        "name": "Email & Collaboration",
        "href": "/solutions/email-collaboration"
      },
      {
        "name": "Backup & Disaster Recovery",
        "href": "/solutions/backup-disaster-recovery"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted cloud migration from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Microsoft Azure",
        "tagline": "Natural home for Windows workloads",
        "description": "Move file servers, SQL databases and line-of-business apps with minimal change. Best for organisations already using Microsoft 365 and Active Directory.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/A_NASA_computer_server_farm_-a.jpg/960px-A_NASA_computer_server_farm_-a.jpg",
        "logo": "/images/brands/azure.svg"
      },
      {
        "name": "Amazon Web Services",
        "tagline": "Breadth, scale and global reach",
        "description": "Flexible compute, storage and managed databases for web apps, booking engines and data workloads that need to scale with demand.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Osservando_il_rack_ESC20_-_ML.jpg/960px-Osservando_il_rack_ESC20_-_ML.jpg",
        "logo": "/images/brands/aws.svg"
      },
      {
        "name": "Google Cloud",
        "tagline": "Analytics and collaboration focus",
        "description": "Strong data, analytics and Workspace integration â€” a good fit for teams that already run on Google tools.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Blade_Server_Chassis_Fujitsu_Primergy_1.jpg/960px-Blade_Server_Chassis_Fujitsu_Primergy_1.jpg",
        "logo": "/images/brands/google-cloud.svg"
      }
    ],
    "related": [
      {
        "name": "Email & Collaboration",
        "href": "/solutions/email-collaboration"
      },
      {
        "name": "Backup & Disaster Recovery",
        "href": "/solutions/backup-disaster-recovery"
      }
    ]
  },
  {
    "slug": "computer-systems",
    "title": "Computer Systems",
    "subtitle": "Desktops, laptops and workstations supplied, configured and deployed for your team.",
    "metaTitle": "Computer Systems â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "IT Infrastructure",
      "href": "/services/it-infrastructure"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "siblings": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      },
      {
        "name": "Display & Projectors",
        "href": "/solutions/display-projectors"
      },
      {
        "name": "Power Solutions (UPS)",
        "href": "/solutions/power-solutions-ups"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted computer systems from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Dell",
        "tagline": "Reliable business desktops and laptops",
        "description": "OptiPlex, Latitude and Vostro ranges with on-site warranty options. Suited to offices that want long-life machines with easy servicing.",
        "image": "/images/sol-computer-systems-1.jpg",
        "logo": "/images/partners/dell.png"
      },
      {
        "name": "HP",
        "tagline": "Business PCs and all-in-ones",
        "description": "ProDesk, EliteBook and all-in-one models for front desks, back offices and managers, with strong security features built in.",
        "image": "/images/sol-computer-systems-2.jpg",
        "logo": "/images/partners/hp.svg"
      },
      {
        "name": "Lenovo",
        "tagline": "ThinkPad and ThinkCentre range",
        "description": "Durable keyboards, compact desktops and great value for bulk rollouts in offices, labs and training rooms.",
        "image": "/images/sol-computer-systems-3.jpg",
        "logo": "/images/partners/lenovo.svg"
      }
    ],
    "related": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      }
    ]
  },
  {
    "slug": "custom-software",
    "title": "Custom Software",
    "subtitle": "Software built around your own workflows and business needs.",
    "metaTitle": "Custom Software â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Software & Web Development",
      "href": "/services/software-web"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Software_developer_at_work_01.jpg/960px-Software_developer_at_work_01.jpg",
    "siblings": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ],
    "eyebrow": "What we offer",
    "heading": "Packages built around your business.",
    "lead": "Pick the option that fits today and scale up as you grow â€” we handle the setup, support and reporting.",
    "cards": [
      {
        "name": "Hotel operations apps",
        "tagline": "Built around how your property works",
        "description": "Housekeeping, maintenance, inventory and guest-request tools that connect to your PMS â€” replacing paper registers and WhatsApp groups.",
        "image": "/images/sol-custom-software-1.jpg",
        "icon": "hotel"
      },
      {
        "name": "Business ERP & CRM",
        "tagline": "One system for sales, stock and billing",
        "description": "Tailored modules for quotations, GST billing, inventory and customer follow-ups, designed for growing traders and service firms.",
        "image": "/images/sol-custom-software-2.jpg",
        "icon": "chart"
      },
      {
        "name": "Mobile & web portals",
        "tagline": "Your service in your customers' hands",
        "description": "Android, iOS and web apps for bookings, orders and service tickets, with dashboards so you can track everything in real time.",
        "image": "/images/sol-custom-software-3.jpg",
        "icon": "phone"
      }
    ],
    "related": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ]
  },
  {
    "slug": "display-projectors",
    "title": "Display & Projectors",
    "subtitle": "Commercial displays and projectors for lobbies, meeting rooms and banquets.",
    "metaTitle": "Display & Projectors â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "IT Infrastructure",
      "href": "/services/it-infrastructure"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "siblings": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      },
      {
        "name": "Display & Projectors",
        "href": "/solutions/display-projectors"
      },
      {
        "name": "Power Solutions (UPS)",
        "href": "/solutions/power-solutions-ups"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted display & projectors from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Epson",
        "tagline": "Bright, dependable projection",
        "description": "3LCD projectors for meeting rooms, banquet halls and classrooms, from portable units to high-lumen laser models.",
        "image": "/images/sol-display-projectors-1.jpg",
        "logo": "/images/partners/epson.svg"
      },
      {
        "name": "BenQ",
        "tagline": "Interactive displays and projectors",
        "description": "Interactive flat panels and projectors with wireless presentation, ideal for boardrooms, training centres and schools.",
        "image": "/images/sol-display-projectors-2.jpg",
        "logo": "/images/brands/benq.svg"
      },
      {
        "name": "LG",
        "tagline": "Commercial displays and video walls",
        "description": "Digital signage, hospitality TVs and narrow-bezel video walls for lobbies, restaurants and control rooms.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/ac/%E8%8A%B1%E6%BC%BEHana%E5%B1%95%E6%BC%94%E7%A9%BA%E9%96%93%28HanaSpace_LED-Video-Wall-Systems%29.jpg",
        "logo": "/images/partners/lg.svg"
      }
    ],
    "related": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      }
    ]
  },
  {
    "slug": "elv-solutions",
    "title": "ELV Solutions",
    "subtitle": "Extra-low-voltage systems â€” intercom, PA and more â€” integrated in one install.",
    "metaTitle": "ELV Solutions â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "CCTV Surveillance",
      "href": "/services/cctv"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/CCTV_cameras_in_Mumbai.jpg/960px-CCTV_cameras_in_Mumbai.jpg",
    "siblings": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted elv solutions from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Honeywell",
        "tagline": "Fire alarm and life-safety systems",
        "description": "Conventional and addressable fire alarm panels, detectors and notification devices for hotels, hospitals and commercial buildings.",
        "image": "/images/sol-elv-solutions-1.jpg",
        "logo": "/images/brands/honeywell.svg"
      },
      {
        "name": "Bosch",
        "tagline": "Public address and intercom",
        "description": "Voice evacuation, background music and intercom systems that keep guests and staff informed during daily operations and emergencies.",
        "image": "/images/sol-elv-solutions-2.jpg",
        "logo": "/images/brands/bosch.png"
      },
      {
        "name": "Ahuja",
        "tagline": "Cost-effective PA solutions",
        "description": "Amplifiers, ceiling speakers and paging systems made in India â€” a practical choice for restaurants, banquet halls and campuses.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/09/Addressable_control_panel-_7000_series.jpg",
        "logo": "/images/brands/ahuja.png"
      }
    ],
    "related": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      }
    ]
  },
  {
    "slug": "email-collaboration",
    "title": "Email & Collaboration",
    "subtitle": "Business email, file sharing and collaboration tools set up for your team.",
    "metaTitle": "Email & Collaboration â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cloud Solutions",
      "href": "/services/cloud"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Viglen_blade_servers.jpg/960px-Viglen_blade_servers.jpg",
    "siblings": [
      {
        "name": "Cloud Migration",
        "href": "/solutions/cloud-migration"
      },
      {
        "name": "Email & Collaboration",
        "href": "/solutions/email-collaboration"
      },
      {
        "name": "Backup & Disaster Recovery",
        "href": "/solutions/backup-disaster-recovery"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted email & collaboration from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Microsoft 365",
        "tagline": "Email, Teams and Office in one",
        "description": "Business email on your own domain, Teams meetings and OneDrive storage, with security and admin controls for growing teams.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Desktop_with_laptop_and_calculator_%28Unsplash%29.jpg/960px-Desktop_with_laptop_and_calculator_%28Unsplash%29.jpg",
        "logo": "/images/brands/microsoft-365.svg"
      },
      {
        "name": "Google Workspace",
        "tagline": "Simple, fast collaboration",
        "description": "Gmail, Meet, Drive and Docs with real-time editing â€” great for teams who work from anywhere and on any device.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Books%2C_pencils%2C_laptop%2C_and_iphone_on_a_desk_%28Unsplash%29.jpg/960px-Books%2C_pencils%2C_laptop%2C_and_iphone_on_a_desk_%28Unsplash%29.jpg",
        "logo": "/images/brands/google-workspace.svg"
      },
      {
        "name": "Zoho Workplace",
        "tagline": "Affordable suite built in India",
        "description": "Mail, chat and documents at a lower cost, with data hosted in India â€” popular with SMEs and startups.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Man_working_on_laptop_and_drinking_coffee_in_cafeteria.jpg/960px-Man_working_on_laptop_and_drinking_coffee_in_cafeteria.jpg",
        "logo": "/images/brands/zoho.png"
      }
    ],
    "related": [
      {
        "name": "Cloud Migration",
        "href": "/solutions/cloud-migration"
      },
      {
        "name": "Backup & Disaster Recovery",
        "href": "/solutions/backup-disaster-recovery"
      }
    ]
  },
  {
    "slug": "email-security",
    "title": "Email Security",
    "subtitle": "Filtering and protection against phishing, spam and malicious attachments.",
    "metaTitle": "Email Security â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cybersecurity (iSecure)",
      "href": "/services/cybersecurity"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Locked_computer_laptop.jpg/960px-Locked_computer_laptop.jpg",
    "siblings": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted email security from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Proofpoint",
        "tagline": "Advanced phishing defence",
        "description": "Blocks targeted phishing, impersonation and malicious links before they reach your inbox, with detailed threat reporting.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Backlit_keyboard.jpg/960px-Backlit_keyboard.jpg",
        "logo": "/images/brands/proofpoint.svg"
      },
      {
        "name": "Mimecast",
        "tagline": "Secure email gateway and archiving",
        "description": "Filtering, continuity and long-term archiving for organisations that need to stay compliant and online even during outages.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Laptop_keyboard_abstraction.jpg/960px-Laptop_keyboard_abstraction.jpg",
        "logo": "/images/brands/mimecast.svg"
      },
      {
        "name": "Barracuda",
        "tagline": "Email protection for SMBs",
        "description": "Spam, malware and ransomware filtering with backup for Microsoft 365, sized and priced for small and mid-size businesses.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Keyboard_laptop.jpg",
        "logo": "/images/brands/barracuda.svg"
      }
    ],
    "related": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ]
  },
  {
    "slug": "endpoint-protection",
    "title": "Endpoint Protection",
    "subtitle": "Antivirus and endpoint security for every computer and device.",
    "metaTitle": "Endpoint Protection â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cybersecurity (iSecure)",
      "href": "/services/cybersecurity"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Locked_computer_laptop.jpg/960px-Locked_computer_laptop.jpg",
    "siblings": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted endpoint protection from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Seqrite",
        "tagline": "Indian endpoint security",
        "description": "Centrally managed antivirus, device control and patch management, with local support and pricing that suits Indian SMEs.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Secured_laptop.jpg/960px-Secured_laptop.jpg",
        "logo": "/images/brands/seqrite.png"
      },
      {
        "name": "Bitdefender GravityZone",
        "tagline": "Lightweight, layered protection",
        "description": "Machine-learning malware defence and ransomware rollback that runs smoothly even on older PCs.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Open_lock_on_laptop_%2849919519837%29.jpg/960px-Open_lock_on_laptop_%2849919519837%29.jpg",
        "logo": "/images/brands/bitdefender.svg"
      },
      {
        "name": "Trend Micro",
        "tagline": "Protection across devices and servers",
        "description": "Endpoint, server and cloud-workload security from one console â€” a strong fit for mixed Windows and Linux estates.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Woman_working_on_her_laptop._External_hard_drive_plugged_into_the_laptop.jpg/960px-Woman_working_on_her_laptop._External_hard_drive_plugged_into_the_laptop.jpg",
        "logo": "/images/brands/trend-micro.svg"
      }
    ],
    "related": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ]
  },
  {
    "slug": "firewall-utm",
    "title": "Firewall & UTM",
    "subtitle": "Firewalls and unified threat management to secure your network edge.",
    "metaTitle": "Firewall & UTM â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cybersecurity (iSecure)",
      "href": "/services/cybersecurity"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Locked_computer_laptop.jpg/960px-Locked_computer_laptop.jpg",
    "siblings": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted firewall & utm from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Fortinet FortiGate",
        "tagline": "High-performance network security",
        "description": "Next-generation firewalls with SD-WAN, VPN and web filtering, from compact desktop units to data-centre appliances.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Cisco_ASA_5510.jpg/960px-Cisco_ASA_5510.jpg",
        "logo": "/images/brands/fortinet.svg"
      },
      {
        "name": "Sophos",
        "tagline": "Synchronised security, simple to manage",
        "description": "XGS firewalls that share threat data with Sophos endpoints and are easy to run from a single cloud dashboard.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Cisco_ASA5506-X.jpg",
        "logo": "/images/brands/sophos.svg"
      },
      {
        "name": "SonicWall",
        "tagline": "Proven UTM for growing businesses",
        "description": "Gateway antivirus, intrusion prevention and secure remote access in a cost-effective package for branch offices and hotels.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Netgear_ProSafe_Dual_WAN_VPN_Gigabit_Firewall_FVS336G_opening.jpeg/960px-Netgear_ProSafe_Dual_WAN_VPN_Gigabit_Firewall_FVS336G_opening.jpeg",
        "logo": "/images/brands/sonicwall.svg"
      }
    ],
    "related": [
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ]
  },
  {
    "slug": "guest-wi-fi",
    "title": "Guest Wi-Fi",
    "subtitle": "Seamless, secure Wi-Fi across rooms, lobby and outdoor areas.",
    "metaTitle": "Guest Wi-Fi â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Hospitality Services",
      "href": "/services/hospitality"
    },
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Mumbai.in_Taj_Hotel_Lobby_-_panoramio.jpg",
    "siblings": [
      {
        "name": "Guest Wi-Fi",
        "href": "/solutions/guest-wi-fi"
      },
      {
        "name": "Hotel AV & IPTV",
        "href": "/solutions/hotel-av-iptv"
      },
      {
        "name": "PMS & Server Setup",
        "href": "/solutions/pms-server-setup"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted guest wi-fi from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Ruckus",
        "tagline": "Hospitality-grade Wi-Fi",
        "description": "High-density access points that hold strong connections in rooms, corridors and banquet halls, with captive portals for guest login.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/%D0%90%D0%BD%D1%82%D0%B5%D0%BD%D0%B8_Ruckus_Wireless_ZoneFlex_R700%2C_indoor_access_point.jpg/960px-%D0%90%D0%BD%D1%82%D0%B5%D0%BD%D0%B8_Ruckus_Wireless_ZoneFlex_R700%2C_indoor_access_point.jpg",
        "logo": "/images/brands/ruckus.png"
      },
      {
        "name": "Aruba Instant On",
        "tagline": "Easy cloud-managed Wi-Fi",
        "description": "Simple app-based setup and guest networks with bandwidth limits, ideal for boutique hotels, cafÃ©s and small resorts.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/81/Access-point-wireless.jpg",
        "logo": "/images/brands/aruba.svg"
      },
      {
        "name": "Ubiquiti UniFi",
        "tagline": "Great coverage at great value",
        "description": "Indoor, outdoor and in-wall access points managed from one controller â€” a smart choice for budget hotels and campuses.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Lobby_of_The_Oberoi%2C_Bangalore.jpg/960px-Lobby_of_The_Oberoi%2C_Bangalore.jpg",
        "logo": "/images/brands/ubiquiti.svg"
      }
    ],
    "related": [
      {
        "name": "Hotel AV & IPTV",
        "href": "/solutions/hotel-av-iptv"
      },
      {
        "name": "PMS & Server Setup",
        "href": "/solutions/pms-server-setup"
      }
    ]
  },
  {
    "slug": "hosting-maintenance",
    "title": "Hosting & Maintenance",
    "subtitle": "Reliable hosting, updates and support for your website and apps.",
    "metaTitle": "Hosting & Maintenance â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Software & Web Development",
      "href": "/services/software-web"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Software_developer_at_work_01.jpg/960px-Software_developer_at_work_01.jpg",
    "siblings": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ],
    "eyebrow": "What we offer",
    "heading": "Packages built around your business.",
    "lead": "Pick the option that fits today and scale up as you grow â€” we handle the setup, support and reporting.",
    "cards": [
      {
        "name": "Managed cloud hosting",
        "tagline": "Fast, secure and monitored",
        "description": "We host your website on tuned cloud servers with SSL, daily backups and uptime monitoring, so you never worry about the server.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Datacenter_Server_Racks_%2822370909788%29.jpg/960px-Datacenter_Server_Racks_%2822370909788%29.jpg",
        "icon": "cloud"
      },
      {
        "name": "Website care plans",
        "tagline": "Updates, fixes and small changes",
        "description": "Monthly plugin and security updates, content edits and performance checks â€” your site stays fresh and safe without hiring in-house staff.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Cern_datacenter.jpg/960px-Cern_datacenter.jpg",
        "icon": "refresh"
      },
      {
        "name": "Domains & business email",
        "tagline": "Everything under one roof",
        "description": "Domain registration, DNS management and email setup handled together, with renewals tracked so nothing ever expires by accident.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Half_filled_server_racks.jpg/960px-Half_filled_server_racks.jpg",
        "icon": "globe"
      }
    ],
    "related": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      }
    ]
  },
  {
    "slug": "hotel-av-iptv",
    "title": "Hotel AV & IPTV",
    "subtitle": "In-room TV, IPTV and banquet AV that guests can use without help.",
    "metaTitle": "Hotel AV & IPTV â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Hospitality Services",
      "href": "/services/hospitality"
    },
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Mumbai.in_Taj_Hotel_Lobby_-_panoramio.jpg",
    "siblings": [
      {
        "name": "Guest Wi-Fi",
        "href": "/solutions/guest-wi-fi"
      },
      {
        "name": "Hotel AV & IPTV",
        "href": "/solutions/hotel-av-iptv"
      },
      {
        "name": "PMS & Server Setup",
        "href": "/solutions/pms-server-setup"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted hotel av & iptv from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Samsung Hospitality TV",
        "tagline": "Smart in-room entertainment",
        "description": "Hotel-mode TVs with welcome screens, casting and central management, so every room shows your brand and the right channels.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/TW_TP_%E5%8F%B0%E5%8C%97_Hotel_Metropolitan_Premier_Taipei_%E9%85%92%E5%BA%97%E6%88%BF%E9%96%93_hotel_room_TV_set_March_2024_R12S.jpg/960px-TW_TP_%E5%8F%B0%E5%8C%97_Hotel_Metropolitan_Premier_Taipei_%E9%85%92%E5%BA%97%E6%88%BF%E9%96%93_hotel_room_TV_set_March_2024_R12S.jpg",
        "logo": "/images/partners/samsung.svg"
      },
      {
        "name": "LG Pro:Centric",
        "tagline": "Interactive hotel IPTV platform",
        "description": "Customisable guest menus, hotel information and room-service ordering on the TV, managed centrally by your IT team.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Luxury_hotel_room_in_Hyderabad%2C_India.jpg/960px-Luxury_hotel_room_in_Hyderabad%2C_India.jpg",
        "logo": "/images/partners/lg.svg"
      },
      {
        "name": "Bose Professional",
        "tagline": "Sound for lobbies and banquets",
        "description": "Background music and conference audio systems that sound clear in restaurants, ballrooms and meeting spaces.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Hotel_room_at_GRT_Temple_Bay_Resorts%2C_Mahabalipuram.jpeg/960px-Hotel_room_at_GRT_Temple_Bay_Resorts%2C_Mahabalipuram.jpeg",
        "logo": "/images/brands/bose.svg"
      }
    ],
    "related": [
      {
        "name": "Guest Wi-Fi",
        "href": "/solutions/guest-wi-fi"
      },
      {
        "name": "PMS & Server Setup",
        "href": "/solutions/pms-server-setup"
      }
    ]
  },
  {
    "slug": "ip-camera-systems",
    "title": "IP Camera Systems",
    "subtitle": "High-definition IP cameras with remote mobile viewing.",
    "metaTitle": "IP Camera Systems â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "CCTV Surveillance",
      "href": "/services/cctv"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/CCTV_cameras_in_Mumbai.jpg/960px-CCTV_cameras_in_Mumbai.jpg",
    "siblings": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted ip camera systems from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Hikvision",
        "tagline": "Wide range of IP cameras",
        "description": "Dome, bullet and PTZ cameras with night vision and smart detection, covering everything from small shops to large campuses.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Vandal_dome-style_security_camera_next_to_signage_on_exterior_of_Target_store.jpg/960px-Vandal_dome-style_security_camera_next_to_signage_on_exterior_of_Target_store.jpg",
        "logo": "/images/brands/hikvision.svg"
      },
      {
        "name": "CP PLUS",
        "tagline": "Popular Indian surveillance brand",
        "description": "Reliable HD and IP cameras with NVRs and strong local service support, at prices that suit SMEs and residential projects.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Security_camera%2C_September_2018.jpg/960px-Security_camera%2C_September_2018.jpg",
        "logo": "/images/partners/cpplus.png"
      },
      {
        "name": "Axis Communications",
        "tagline": "Premium network cameras",
        "description": "High-end cameras with excellent image quality and cybersecurity features for banks, hotels and critical sites.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Surveillance_camera_in_K%C3%B6nigsdorf.jpg/960px-Surveillance_camera_in_K%C3%B6nigsdorf.jpg",
        "logo": "/images/brands/axis.svg"
      }
    ],
    "related": [
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ]
  },
  {
    "slug": "lan-wi-fi-networking",
    "title": "LAN & Wi-Fi Networking",
    "subtitle": "Wired and wireless networks designed for coverage, speed and stability.",
    "metaTitle": "LAN & Wi-Fi Networking â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Managed Network & AMC",
      "href": "/services/managed-network-amc"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Network_switches.jpg/960px-Network_switches.jpg",
    "siblings": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted lan & wi-fi networking from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Cisco",
        "tagline": "Enterprise switching and wireless",
        "description": "Catalyst and Meraki switches and access points for organisations that need maximum reliability and advanced network control.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Network_cables_and_switch.jpg/960px-Network_cables_and_switch.jpg",
        "logo": "/images/brands/cisco.svg"
      },
      {
        "name": "Aruba (HPE)",
        "tagline": "Smart, secure campus networks",
        "description": "Switches and Wi-Fi with built-in policy and analytics, a strong fit for offices, hospitals and education campuses.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/bc/19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg",
        "logo": "/images/brands/aruba.svg"
      },
      {
        "name": "TP-Link Omada",
        "tagline": "Affordable managed networking",
        "description": "PoE switches, gateways and access points managed from one controller â€” excellent value for small offices and hotels.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Wireless_access_point.jpg",
        "logo": "/images/brands/tp-link.svg"
      }
    ],
    "related": [
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ]
  },
  {
    "slug": "network-monitoring",
    "title": "Network Monitoring",
    "subtitle": "Proactive monitoring that spots issues before users notice.",
    "metaTitle": "Network Monitoring â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Managed Network & AMC",
      "href": "/services/managed-network-amc"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Network_switches.jpg/960px-Network_switches.jpg",
    "siblings": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted network monitoring from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "PRTG",
        "tagline": "All-in-one network monitoring",
        "description": "Watches bandwidth, devices and servers with clear dashboards and alerts, so problems are spotted before users notice.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/e4/NOC-IUPUI.jpg",
        "logo": "/images/brands/prtg.svg"
      },
      {
        "name": "ManageEngine OpManager",
        "tagline": "Monitoring with deep reporting",
        "description": "Fault and performance monitoring for routers, switches and servers, with reports that make capacity planning easy.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Technician_monitoring_room_at_NERSC_data_center.jpg/960px-Technician_monitoring_room_at_NERSC_data_center.jpg",
        "logo": "/images/brands/manageengine.png"
      },
      {
        "name": "Zabbix",
        "tagline": "Open-source, highly flexible",
        "description": "Enterprise-grade monitoring without licence costs â€” ideal when you want custom checks across many sites.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/NOC-Architel.jpg/960px-NOC-Architel.jpg",
        "logo": "/images/brands/zabbix.svg"
      }
    ],
    "related": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ]
  },
  {
    "slug": "pms-server-setup",
    "title": "PMS & Server Setup",
    "subtitle": "Servers and networking that keep your property management system running.",
    "metaTitle": "PMS & Server Setup â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Hospitality Services",
      "href": "/services/hospitality"
    },
    "heroImage": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Mumbai.in_Taj_Hotel_Lobby_-_panoramio.jpg",
    "siblings": [
      {
        "name": "Guest Wi-Fi",
        "href": "/solutions/guest-wi-fi"
      },
      {
        "name": "Hotel AV & IPTV",
        "href": "/solutions/hotel-av-iptv"
      },
      {
        "name": "PMS & Server Setup",
        "href": "/solutions/pms-server-setup"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted pms & server setup from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "IDS Next",
        "tagline": "Popular PMS for Indian hotels",
        "description": "We size, install and secure the servers and network that run your IDS FortuneNext setup, with backup and failover planned in.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Reception_desk_at_Hotel_Holiday_Inn_Helsinki_City_Centre.jpg/960px-Reception_desk_at_Hotel_Holiday_Inn_Helsinki_City_Centre.jpg",
        "logo": "/images/brands/idsnext.png"
      },
      {
        "name": "Oracle OPERA",
        "tagline": "Enterprise hotel PMS",
        "description": "Workstations, interfaces and connectivity prepared for OPERA, including POS, door-lock and call-accounting integration.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Entrance_lounge_and_reception_desks_of_the_Carlton_Hotel_Downtown_Core_Singapore.jpg/960px-Entrance_lounge_and_reception_desks_of_the_Carlton_Hotel_Downtown_Core_Singapore.jpg",
        "logo": "/images/brands/oracle.svg"
      },
      {
        "name": "eZee Absolute",
        "tagline": "Cloud PMS for growing properties",
        "description": "Front-desk PCs, printers, network and internet redundancy set up so your cloud PMS stays online through every shift.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/IBM_server_rack_internals_-_IBM_rack_server_serverroom_xseries_xseries_336_-_IMG_0556.jpg/960px-IBM_server_rack_internals_-_IBM_rack_server_serverroom_xseries_xseries_336_-_IMG_0556.jpg",
        "wordmark": "eZee Absolute"
      }
    ],
    "related": [
      {
        "name": "Guest Wi-Fi",
        "href": "/solutions/guest-wi-fi"
      },
      {
        "name": "Hotel AV & IPTV",
        "href": "/solutions/hotel-av-iptv"
      }
    ]
  },
  {
    "slug": "power-solutions-ups",
    "title": "Power Solutions (UPS)",
    "subtitle": "UPS and power backup that protect equipment from outages and surges.",
    "metaTitle": "Power Solutions (UPS) â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "IT Infrastructure",
      "href": "/services/it-infrastructure"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "siblings": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      },
      {
        "name": "Display & Projectors",
        "href": "/solutions/display-projectors"
      },
      {
        "name": "Power Solutions (UPS)",
        "href": "/solutions/power-solutions-ups"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted power solutions (ups) from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "APC by Schneider Electric",
        "tagline": "Trusted UPS for IT loads",
        "description": "Back-UPS and Smart-UPS ranges that protect PCs, servers and network racks from outages and voltage spikes.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/UPS_-_uninterruptible_power_supply.JPG/960px-UPS_-_uninterruptible_power_supply.JPG",
        "logo": "/images/brands/apc.svg"
      },
      {
        "name": "Vertiv",
        "tagline": "Online UPS for critical systems",
        "description": "Double-conversion UPS systems for server rooms, data centres and hotel back offices that cannot afford downtime.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/MGE_Uninterruptible_Power_Supply_at_NERSC.jpg/960px-MGE_Uninterruptible_Power_Supply_at_NERSC.jpg",
        "logo": "/images/brands/vertiv.svg"
      },
      {
        "name": "Luminous",
        "tagline": "Inverters and UPS for everyday power",
        "description": "Cost-effective power backup for offices, shops and homes, with wide service coverage across India.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Schneider_Electric_APC_Back-UPS_1100VA_%28India%29_2025.jpg/960px-Schneider_Electric_APC_Back-UPS_1100VA_%28India%29_2025.jpg",
        "logo": "/images/brands/luminous.svg"
      }
    ],
    "related": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      }
    ]
  },
  {
    "slug": "printers-scanners",
    "title": "Printers & Scanners",
    "subtitle": "Office and front-desk printing and scanning, set up and networked.",
    "metaTitle": "Printers & Scanners â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "IT Infrastructure",
      "href": "/services/it-infrastructure"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "siblings": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      },
      {
        "name": "Display & Projectors",
        "href": "/solutions/display-projectors"
      },
      {
        "name": "Power Solutions (UPS)",
        "href": "/solutions/power-solutions-ups"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted printers & scanners from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "HP",
        "tagline": "Business laser printers and MFPs",
        "description": "Fast, secure LaserJet printers and multifunction devices for front offices, accounts teams and busy shared spaces.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Canon_imageRUNNER_ADVANCE_DX_C5860_Color_Laser_Multifunction_Printer_%26_Canon_imageRUNNER_ADVANCE_DX_C7770_Color_Laser_Multifunction_Printer.jpg/960px-Canon_imageRUNNER_ADVANCE_DX_C5860_Color_Laser_Multifunction_Printer_%26_Canon_imageRUNNER_ADVANCE_DX_C7770_Color_Laser_Multifunction_Printer.jpg",
        "logo": "/images/partners/hp.svg"
      },
      {
        "name": "Canon",
        "tagline": "Multifunction copiers and scanners",
        "description": "imageRUNNER copiers and document scanners for high-volume printing, scanning and digitising records.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Laser_printer_7_%288657124662%29.jpg/960px-Laser_printer_7_%288657124662%29.jpg",
        "logo": "/images/partners/canon.svg"
      },
      {
        "name": "Brother",
        "tagline": "Compact and economical printing",
        "description": "Reliable mono and colour printers with low running costs, ideal for small offices and reception desks.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Canon_MAXIFY_GX_6080_Multifunction_ink-jet_Printer.jpg/960px-Canon_MAXIFY_GX_6080_Multifunction_ink-jet_Printer.jpg",
        "logo": "/images/brands/brother.svg"
      }
    ],
    "related": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      }
    ]
  },
  {
    "slug": "security-audit",
    "title": "Security Audit",
    "subtitle": "A clear review of your security gaps, with prioritised fixes.",
    "metaTitle": "Security Audit â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Cybersecurity (iSecure)",
      "href": "/services/cybersecurity"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Locked_computer_laptop.jpg/960px-Locked_computer_laptop.jpg",
    "siblings": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      },
      {
        "name": "Security Audit",
        "href": "/solutions/security-audit"
      }
    ],
    "eyebrow": "What we offer",
    "heading": "Packages built around your business.",
    "lead": "Pick the option that fits today and scale up as you grow â€” we handle the setup, support and reporting.",
    "cards": [
      {
        "name": "Vulnerability assessment",
        "tagline": "Find the gaps before attackers do",
        "description": "Scans of servers, firewalls, Wi-Fi and websites, with a clear report ranking each issue by risk and how to fix it.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Hacker_typing_on_a_Linux_laptop_full_of_stickers.jpg/960px-Hacker_typing_on_a_Linux_laptop_full_of_stickers.jpg",
        "icon": "search"
      },
      {
        "name": "Firewall & policy review",
        "tagline": "Make your defences actually work",
        "description": "We review firewall rules, VPN access, passwords and backups against best practice, then help close every gap we find.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Batelco_Network_Operations_Centre_%28NOC%29.JPG/960px-Batelco_Network_Operations_Centre_%28NOC%29.JPG",
        "icon": "shield"
      },
      {
        "name": "Compliance readiness",
        "tagline": "Prepare for ISO 27001 and data-protection rules",
        "description": "Gap analysis, documentation and staff awareness so you are ready for audits and India's data-protection requirements.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/EU_cyber_security_conference_2017_-_Rain_Ottis.jpg",
        "icon": "clipboard"
      }
    ],
    "related": [
      {
        "name": "Firewall & UTM",
        "href": "/solutions/firewall-utm"
      },
      {
        "name": "Endpoint Protection",
        "href": "/solutions/endpoint-protection"
      },
      {
        "name": "Email Security",
        "href": "/solutions/email-security"
      }
    ]
  },
  {
    "slug": "seo-digital-marketing",
    "title": "SEO & Digital Marketing",
    "subtitle": "Search visibility and digital campaigns that grow your reach.",
    "metaTitle": "SEO & Digital Marketing â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Software & Web Development",
      "href": "/services/software-web"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Software_developer_at_work_01.jpg/960px-Software_developer_at_work_01.jpg",
    "siblings": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ],
    "eyebrow": "What we offer",
    "heading": "Packages built around your business.",
    "lead": "Pick the option that fits today and scale up as you grow â€” we handle the setup, support and reporting.",
    "cards": [
      {
        "name": "Search engine optimisation",
        "tagline": "Get found on Google",
        "description": "On-page fixes, local SEO and content that helps your hotel or business rank for the searches your customers actually make.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Interpreting_Ecommerce_Website_Analytics.jpg/960px-Interpreting_Ecommerce_Website_Analytics.jpg",
        "logo": "/images/brands/google.svg"
      },
      {
        "name": "Google Business Profile & Ads",
        "tagline": "More calls, visits and bookings",
        "description": "Optimised map listings, review management and targeted search ads with clear monthly reports on leads and spend.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/29/Visitor_Analytics_Dashboard.jpg",
        "logo": "/images/brands/google.svg"
      },
      {
        "name": "Social media marketing",
        "tagline": "Build your brand on Meta and Instagram",
        "description": "Content calendars, creative design and paid campaigns that keep your brand visible and drive direct enquiries.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Social_Media_App_Icons_On_The_Screen_of_A_Smartphone.jpg/960px-Social_Media_App_Icons_On_The_Screen_of_A_Smartphone.jpg",
        "logo": "/images/brands/meta.svg"
      }
    ],
    "related": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ]
  },
  {
    "slug": "server-storage-backup",
    "title": "Server, Storage & Backup",
    "subtitle": "Servers, storage and backup systems that keep your data safe and your applications running.",
    "metaTitle": "Server, Storage & Backup â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "IT Infrastructure",
      "href": "/services/it-infrastructure"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "siblings": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      },
      {
        "name": "Display & Projectors",
        "href": "/solutions/display-projectors"
      },
      {
        "name": "Power Solutions (UPS)",
        "href": "/solutions/power-solutions-ups"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted server, storage & backup from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Dell PowerEdge",
        "tagline": "Versatile rack and tower servers",
        "description": "From single-tower servers for small offices to dense rack systems for virtualisation and databases.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Racks_Amravati_Data_Center.jpg/960px-Racks_Amravati_Data_Center.jpg",
        "logo": "/images/partners/dell.png"
      },
      {
        "name": "HPE ProLiant",
        "tagline": "Secure, manageable servers",
        "description": "Servers with built-in iLO remote management and strong security, suited to PMS, ERP and file-server workloads.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/CiscoUCS.JPG/960px-CiscoUCS.JPG",
        "logo": "/images/brands/hpe.svg"
      },
      {
        "name": "QNAP",
        "tagline": "Flexible NAS storage",
        "description": "Network storage for file sharing, backups and CCTV archives, with snapshot protection against ransomware.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Synology_nas_413j_front_open.jpg/960px-Synology_nas_413j_front_open.jpg",
        "logo": "/images/brands/qnap.svg"
      }
    ],
    "related": [
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      }
    ]
  },
  {
    "slug": "structured-cabling",
    "title": "Structured Cabling",
    "subtitle": "Neat, labelled, standards-based cabling and rack work.",
    "metaTitle": "Structured Cabling â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Managed Network & AMC",
      "href": "/services/managed-network-amc"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Network_switches.jpg/960px-Network_switches.jpg",
    "siblings": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Structured Cabling",
        "href": "/solutions/structured-cabling"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted structured cabling from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "CommScope",
        "tagline": "Premium copper and fibre systems",
        "description": "Certified Cat6A and fibre solutions with long system warranties for new buildings, hotels and data centres.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Sdtpa_wmf-7.jpg/960px-Sdtpa_wmf-7.jpg",
        "logo": "/images/brands/commscope.svg"
      },
      {
        "name": "Panduit",
        "tagline": "Organised, high-performance cabling",
        "description": "Patch panels, cable management and pathways that keep racks tidy and networks easy to maintain.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/04/Fiber_patch_panel_%2814072890962%29.jpg",
        "logo": "/images/brands/panduit.svg"
      },
      {
        "name": "D-Link Cabling",
        "tagline": "Dependable, cost-effective cabling",
        "description": "Cat6 cables, jacks and racks that deliver solid performance for offices, schools and mid-size projects.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Cable_closet_bh.jpg/960px-Cable_closet_bh.jpg",
        "logo": "/images/partners/dlink.svg"
      }
    ],
    "related": [
      {
        "name": "LAN & Wi-Fi Networking",
        "href": "/solutions/lan-wi-fi-networking"
      },
      {
        "name": "Network Monitoring",
        "href": "/solutions/network-monitoring"
      },
      {
        "name": "AMC Plans",
        "href": "/solutions/amc-plans"
      }
    ]
  },
  {
    "slug": "video-conferencing",
    "title": "Video Conferencing",
    "subtitle": "Meeting-room and boardroom video systems that connect in one click.",
    "metaTitle": "Video Conferencing â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "IT Infrastructure",
      "href": "/services/it-infrastructure"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "siblings": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      },
      {
        "name": "Video Conferencing",
        "href": "/solutions/video-conferencing"
      },
      {
        "name": "Display & Projectors",
        "href": "/solutions/display-projectors"
      },
      {
        "name": "Power Solutions (UPS)",
        "href": "/solutions/power-solutions-ups"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted video conferencing from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Poly",
        "tagline": "Clear audio and video for every room",
        "description": "Video bars, speakerphones and headsets that make meetings sound and look professional on Teams, Zoom and Meet.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Cisco_TelePresence_Conference_Room_-_Videoconference_%2817426258345%29.jpg/960px-Cisco_TelePresence_Conference_Room_-_Videoconference_%2817426258345%29.jpg",
        "logo": "/images/brands/poly.svg"
      },
      {
        "name": "Logitech",
        "tagline": "Simple meeting-room kits",
        "description": "Plug-and-play cameras and room solutions that turn any meeting room into a video room in minutes.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Video_conference_room_%283570807285%29.jpg/960px-Video_conference_room_%283570807285%29.jpg",
        "logo": "/images/brands/logitech.svg"
      },
      {
        "name": "Yealink",
        "tagline": "Feature-rich and great value",
        "description": "All-in-one video bars, touch panels and IP phones for huddle rooms, boardrooms and hybrid offices.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Global-corporate-video-call-in-meeting-room-with-d-2025-02-11-16-23-09-utc.jpg/960px-Global-corporate-video-call-in-meeting-room-with-d-2025-02-11-16-23-09-utc.jpg",
        "logo": "/images/brands/yealink.png"
      }
    ],
    "related": [
      {
        "name": "Server, Storage & Backup",
        "href": "/solutions/server-storage-backup"
      },
      {
        "name": "Computer Systems",
        "href": "/solutions/computer-systems"
      },
      {
        "name": "Printers & Scanners",
        "href": "/solutions/printers-scanners"
      }
    ]
  },
  {
    "slug": "video-management-system",
    "title": "Video Management System",
    "subtitle": "Central software to view, record and search footage across sites.",
    "metaTitle": "Video Management System â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "CCTV Surveillance",
      "href": "/services/cctv"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/CCTV_cameras_in_Mumbai.jpg/960px-CCTV_cameras_in_Mumbai.jpg",
    "siblings": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Video Management System",
        "href": "/solutions/video-management-system"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ],
    "eyebrow": "Brands we offer",
    "heading": "Trusted video management system from leading brands.",
    "lead": "We supply, install and support each brand below â€” and help you pick the right fit for your property or office.",
    "cards": [
      {
        "name": "Milestone XProtect",
        "tagline": "Open-platform VMS",
        "description": "Works with thousands of camera models and scales from a single site to city-wide deployments with central monitoring.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Day_224_-_West_Midlands_Police_-_Football_Policing_-_Control_Room_%287752980890%29.jpg",
        "wordmark": "Milestone XProtect"
      },
      {
        "name": "Hikvision HikCentral",
        "tagline": "Unified security management",
        "description": "Combines video, access control and alarms in one dashboard, ideal for campuses and multi-floor properties.",
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Real-time_bus_tracking_control_room_in_Lebanon.jpg",
        "logo": "/images/brands/hikvision.svg"
      },
      {
        "name": "Genetec Security Center",
        "tagline": "Enterprise security platform",
        "description": "Unified video, access and licence-plate recognition for large organisations that need advanced investigation tools.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Closed-circuit_television_cameras%2C_monitors_and_Signal_over_Platform_of_the_THSR_Taichung_Station_01.jpg/960px-Closed-circuit_television_cameras%2C_monitors_and_Signal_over_Platform_of_the_THSR_Taichung_Station_01.jpg",
        "logo": "/images/brands/genetec.png"
      }
    ],
    "related": [
      {
        "name": "IP Camera Systems",
        "href": "/solutions/ip-camera-systems"
      },
      {
        "name": "Access Control",
        "href": "/solutions/access-control"
      },
      {
        "name": "ELV Solutions",
        "href": "/solutions/elv-solutions"
      }
    ]
  },
  {
    "slug": "website-development",
    "title": "Website Development",
    "subtitle": "Fast, mobile-friendly websites built to bring in enquiries and bookings.",
    "metaTitle": "Website Development â€” Magnifying Group",
    "metaDescription": "Magnifying Group â€” IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
    "parent": {
      "name": "Software & Web Development",
      "href": "/services/software-web"
    },
    "heroImage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Software_developer_at_work_01.jpg/960px-Software_developer_at_work_01.jpg",
    "siblings": [
      {
        "name": "Website Development",
        "href": "/solutions/website-development"
      },
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ],
    "eyebrow": "What we offer",
    "heading": "Packages built around your business.",
    "lead": "Pick the option that fits today and scale up as you grow â€” we handle the setup, support and reporting.",
    "cards": [
      {
        "name": "WordPress",
        "tagline": "Flexible sites you can update yourself",
        "description": "Fast, SEO-friendly business and hotel websites with an easy editor, so your team can change text and photos anytime.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Software_developer_at_work_02.jpg/960px-Software_developer_at_work_02.jpg",
        "logo": "/images/brands/wordpress.svg"
      },
      {
        "name": "Shopify & WooCommerce",
        "tagline": "Online stores that sell",
        "description": "E-commerce sites with payment gateways, inventory and shipping built in, for brands ready to sell online.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Website_Heatmap_Analysis_on_Desktop.jpg/960px-Website_Heatmap_Analysis_on_Desktop.jpg",
        "logo": ["/images/brands/shopify.svg","/images/brands/woocommerce.svg"]
      },
      {
        "name": "Custom web apps",
        "tagline": "Built exactly to your workflow",
        "description": "Booking engines, client portals and dashboards on modern frameworks when an off-the-shelf site is not enough.",
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Responsive_design_-_Commons_Android_app.jpg/960px-Responsive_design_-_Commons_Android_app.jpg",
        "icon": "code"
      }
    ],
    "related": [
      {
        "name": "Custom Software",
        "href": "/solutions/custom-software"
      },
      {
        "name": "SEO & Digital Marketing",
        "href": "/solutions/seo-digital-marketing"
      },
      {
        "name": "Hosting & Maintenance",
        "href": "/solutions/hosting-maintenance"
      }
    ]
  }
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
