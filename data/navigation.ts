export type NavLink = { name: string; href: string };
export type Service = NavLink & { solutions: NavLink[]; blurb?: string };

export const companyLinks: NavLink[] = [
  {
    "name": "About us",
    "href": "/about"
  },
  {
    "name": "Vision & mission",
    "href": "/about#vision-mission"
  },
  {
    "name": "Our founder",
    "href": "/team"
  },
  {
    "name": "Our branches",
    "href": "/branches"
  },
  {
    "name": "Careers",
    "href": "/careers"
  }
];

export const insightsLinks: NavLink[] = [
  {
    "name": "News",
    "href": "/insights"
  },
  {
    "name": "Blog",
    "href": "/insights"
  }
];

export const services: Service[] = [
  {
    "name": "IT Infrastructure",
    "href": "/services/it-infrastructure",
    "solutions": [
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
    ]
  },
  {
    "name": "Cybersecurity (iSecure)",
    "href": "/services/cybersecurity",
    "solutions": [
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
    ]
  },
  {
    "name": "Software & Web Development",
    "href": "/services/software-web",
    "solutions": [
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
    ]
  },
  {
    "name": "Managed Network & AMC",
    "href": "/services/managed-network-amc",
    "solutions": [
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
    ]
  },
  {
    "name": "CCTV Surveillance",
    "href": "/services/cctv",
    "solutions": [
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
    ]
  },
  {
    "name": "IT Asset Disposition",
    "href": "/services/itad",
    "solutions": [],
    "blurb": "Secure collection, data wiping and responsible recycling of old IT equipment."
  },
  {
    "name": "Cloud Solutions",
    "href": "/services/cloud",
    "solutions": [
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
    ]
  },
  {
    "name": "Hospitality Services",
    "href": "/services/hospitality",
    "solutions": [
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
    ]
  },
  {
    "name": "Electrical Fitting",
    "href": "/services/electrical",
    "solutions": [],
    "blurb": "Wiring, points and power distribution for IT, AV and security installs."
  },
  {
    "name": "Consulting & Compliance",
    "href": "/services/consulting",
    "solutions": [],
    "blurb": "IT audits, technology roadmaps and compliance guidance."
  }
];
