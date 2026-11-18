export type Block =
  | { type: "p" | "h2" | "tip"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string; category: "News" | "Guide" | "Project"; featured: boolean; minutes: number;
  title: string; summary: string; image: string; body: Block[];
};

export const articles: Article[] = [
  {
    "slug": "hotel-wifi-planning",
    "category": "Guide",
    "featured": true,
    "minutes": 6,
    "title": "Planning hotel Wi-Fi that guests actually rate well",
    "summary": "Coverage maps, bandwidth per room and captive portals — a practical checklist before you buy a single access point.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg",
    "body": [
      {
        "type": "p",
        "text": "Ask any hotel manager what guests complain about most and Wi-Fi is usually near the top. The good news: most poor hotel Wi-Fi is not caused by cheap equipment, but by skipping the planning stage. Here is the checklist we use before recommending a single access point."
      },
      {
        "type": "h2",
        "text": "1. Start with a site survey, not a product brochure"
      },
      {
        "type": "p",
        "text": "Thick walls, mirrors, lift shafts and long corridors all absorb or reflect wireless signals. A physical survey — walking the property with a test access point — shows where signals actually reach. Mounting one access point per corridor rarely works in rooms with heavy doors and bathrooms between the corridor and the bed."
      },
      {
        "type": "ul",
        "items": [
          "Plan for coverage <em>inside the room</em>, near the bed and desk, not just in the corridor.",
          "Survey banquet halls, the pool deck, restaurants and lawns separately — they need outdoor or high-density units.",
          "Note where network cabling can realistically be run; this decides where access points can go."
        ]
      },
      {
        "type": "h2",
        "text": "2. Size bandwidth per room, not per property"
      },
      {
        "type": "p",
        "text": "Today's guest carries two or three devices and expects to stream video in the evening. A useful starting point is 5–10 Mbps of internet bandwidth per occupied room at peak time, with more for business and conference hotels. Ask your internet provider for a dedicated leased line rather than a shared broadband plan, and add a second link from a different provider for failover."
      },
      {
        "type": "h2",
        "text": "3. Separate guest, staff and system networks"
      },
      {
        "type": "p",
        "text": "Guests, your front-desk PMS, CCTV cameras and smart TVs should never share one flat network. Using separate VLANs and SSIDs keeps a guest's infected laptop away from your billing system, and lets you give staff and critical systems priority when the network is busy."
      },
      {
        "type": "h2",
        "text": "4. Make login simple — and legally compliant"
      },
      {
        "type": "p",
        "text": "A branded captive portal lets guests log in with their room number and surname, or with a one-time password. In India, public Wi-Fi providers are expected to authenticate users and keep access logs, so choose a controller or gateway that records sessions and stores logs for the required period."
      },
      {
        "type": "h2",
        "text": "5. Plan for management and monitoring"
      },
      {
        "type": "p",
        "text": "Cloud-managed systems let your IT partner see problems — an offline access point, a saturated link — before guests call the front desk. Ask for monthly reports on usage, peak devices and uptime."
      },
      {
        "type": "tip",
        "text": "Budget for the cabling and switches, not just the access points. A well-placed mid-range access point on good cabling will outperform a premium one mounted in the wrong spot."
      }
    ]
  },
  {
    "slug": "guest-data-protection",
    "category": "News",
    "featured": false,
    "minutes": 5,
    "title": "What India's new data-protection rules mean for guest data",
    "summary": "The DPDP Act changes how hotels and businesses collect, store and share personal data. Here is what to prepare.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Network_server_and_technician.jpg/960px-Network_server_and_technician.jpg",
    "body": [
      {
        "type": "p",
        "text": "India's Digital Personal Data Protection Act, 2023 (DPDP Act), together with the rules issued under it, sets out how organisations must handle the personal data of people in India. Hotels collect more personal data than most businesses — ID documents, phone numbers, payment details, travel plans — so this matters for every property, large or small."
      },
      {
        "type": "h2",
        "text": "What counts as personal data at a hotel?"
      },
      {
        "type": "ul",
        "items": [
          "Guest registration details and copies of ID documents.",
          "Phone numbers and emails used for bookings, Wi-Fi login and marketing.",
          "CCTV footage, key-card logs and in-room preferences.",
          "Staff records held by HR and payroll."
        ]
      },
      {
        "type": "h2",
        "text": "Key obligations to prepare for"
      },
      {
        "type": "p",
        "text": "The Act is built around consent and purpose. In simple terms, you should collect only what you need, tell people clearly why you are collecting it, protect it with reasonable security safeguards, and delete it when it is no longer required. Organisations must also notify affected people and the Data Protection Board in the event of a personal-data breach."
      },
      {
        "type": "h2",
        "text": "Practical steps for your property"
      },
      {
        "type": "ul",
        "items": [
          "<strong>Map your data:</strong> list where guest data lives — PMS, booking engine, email, WhatsApp, paper registers, CCTV recorders.",
          "<strong>Update notices and consent:</strong> registration forms, Wi-Fi portals and marketing sign-ups should explain what is collected and why.",
          "<strong>Tighten access:</strong> give each staff member their own login and only the access their role needs.",
          "<strong>Secure the basics:</strong> firewalls, endpoint protection, encrypted backups and regular patching.",
          "<strong>Set retention periods:</strong> decide how long you keep ID copies, CCTV footage and logs, and delete on schedule.",
          "<strong>Plan for incidents:</strong> know who to call and what to do if data is lost or stolen."
        ]
      },
      {
        "type": "tip",
        "text": "Many of the technical safeguards the Act expects — access control, backups, logging, firewalls — are things a well-run IT setup should already have. A security audit is a good place to find the gaps. This article is general guidance, not legal advice; consult a legal professional for your specific obligations."
      }
    ]
  },
  {
    "slug": "cctv-storage",
    "category": "Guide",
    "featured": false,
    "minutes": 5,
    "title": "CCTV storage: how many days of recording do you really need?",
    "summary": "A simple way to calculate hard-disk size for your cameras — and the settings that quietly double it.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Optic_fiber_cables_03.jpg/960px-Optic_fiber_cables_03.jpg",
    "body": [
      {
        "type": "p",
        "text": "“How many days will it record?” is the most common question we hear on CCTV projects. The answer depends on four things: the number of cameras, resolution, compression and how many hours a day each camera records."
      },
      {
        "type": "h2",
        "text": "A quick way to estimate storage"
      },
      {
        "type": "p",
        "text": "Storage per camera per day ≈ bitrate (Mbps) × 86,400 seconds ÷ 8 ÷ 1,000 = gigabytes per day. A typical 2 MP (1080p) camera using H.265 compression runs at around 2 Mbps, which works out to roughly <strong>21–22 GB per day</strong> when recording continuously."
      },
      {
        "type": "ul",
        "items": [
          "16 cameras × 21.6 GB × 30 days ≈ <strong>10.4 TB</strong>",
          "16 cameras × 21.6 GB × 15 days ≈ <strong>5.2 TB</strong>",
          "Switch the same cameras to 4 MP and the requirement roughly doubles."
        ]
      },
      {
        "type": "h2",
        "text": "How long should you keep footage?"
      },
      {
        "type": "p",
        "text": "For most hotels, shops and offices, 30 days is a sensible target: long enough to investigate incidents that are reported late, without excessive storage cost. Banks, jewellers and some regulated sites may need longer. Check any requirements from your insurer, local police guidance or industry body."
      },
      {
        "type": "h2",
        "text": "Settings that change the answer"
      },
      {
        "type": "ul",
        "items": [
          "<strong>H.265 / H.265+ compression</strong> can cut storage by 40–50% compared with H.264.",
          "<strong>Motion or event recording</strong> for low-traffic areas such as stores and back gates saves space.",
          "<strong>Frame rate:</strong> 12–15 fps is plenty for general surveillance; 25–30 fps is for cash counters and entrances.",
          "<strong>Night-time noise</strong> from poor lighting increases bitrate — good IR or white-light coverage helps."
        ]
      },
      {
        "type": "tip",
        "text": "Use surveillance-rated hard disks, keep the recorder on a UPS, and enable health alerts. A full or failed disk is the most common reason footage is missing when it is needed most."
      }
    ]
  },
  {
    "slug": "structured-cabling-checklist",
    "category": "Project",
    "featured": false,
    "minutes": 5,
    "title": "Project checklist: structured cabling for a new property",
    "summary": "Cabling is the one part of your network you cannot easily change later. Get these decisions right during construction.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/The_Crowne_Plaza_Lobby_-_WikiConference_India_2026_-_Kochi_2026-09-03_02514.jpg/960px-The_Crowne_Plaza_Lobby_-_WikiConference_India_2026_-_Kochi_2026-09-03_02514.jpg",
    "body": [
      {
        "type": "p",
        "text": "Access points, switches and cameras get replaced every five to eight years. The cabling behind the walls is expected to last fifteen years or more. That is why structured cabling deserves careful planning while a building is still under construction or renovation."
      },
      {
        "type": "h2",
        "text": "Before the walls close"
      },
      {
        "type": "ul",
        "items": [
          "Finalise the locations of access points, CCTV cameras, TVs, POS terminals and desks with the architect.",
          "Plan at least two data points per guest room (TV/IPTV and a spare) plus ceiling points for Wi-Fi.",
          "Leave spare conduit capacity — around 30–40% — for future cables.",
          "Keep data cables separated from electrical wiring to avoid interference."
        ]
      },
      {
        "type": "h2",
        "text": "Choosing the right cable"
      },
      {
        "type": "p",
        "text": "Cat6 is the practical minimum for new projects; Cat6A is worth considering for access-point runs, as newer Wi-Fi standards push more data through each link. Use fibre between floors or buildings and for any run longer than about 90 metres, which is the limit for copper Ethernet."
      },
      {
        "type": "h2",
        "text": "Racks, labelling and documentation"
      },
      {
        "type": "ul",
        "items": [
          "Plan a ventilated server room or rack location on each floor with dedicated power and UPS.",
          "Label every cable at both ends using a consistent scheme (floor-room-port).",
          "Use patch panels and cable managers — never terminate cables directly into switches.",
          "Ask for a floor plan showing every outlet and its label at handover."
        ]
      },
      {
        "type": "h2",
        "text": "Test and certify"
      },
      {
        "type": "p",
        "text": "Every link should be tested with a certification tester and the reports handed over. This proves the installation meets the standard and protects you if performance problems appear later."
      },
      {
        "type": "tip",
        "text": "Coordinate cabling with the electrical contractor and interior designer early. Moving a single ceiling point after the false ceiling is finished costs far more than planning it right the first time."
      }
    ]
  },
  {
    "slug": "firewall-vs-router",
    "category": "Guide",
    "featured": false,
    "minutes": 4,
    "title": "Firewall vs. router — why your business needs both",
    "summary": "Your internet router connects you to the world. A firewall decides what is allowed in and out. They are not the same job.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Cisco_switch_stack_-_IMG_0691.jpg/960px-Cisco_switch_stack_-_IMG_0691.jpg",
    "body": [
      {
        "type": "p",
        "text": "Many small businesses and hotels run on the router supplied by their internet provider and assume it “has a firewall built in”. Technically it does — but it is a very basic one. Here is the difference, and why it matters."
      },
      {
        "type": "h2",
        "text": "What a router does"
      },
      {
        "type": "p",
        "text": "A router connects your internal network to the internet and passes traffic between them. ISP routers usually include basic address translation (NAT) that hides internal devices, but they do not inspect what that traffic actually contains."
      },
      {
        "type": "h2",
        "text": "What a business firewall adds"
      },
      {
        "type": "ul",
        "items": [
          "<strong>Threat inspection:</strong> intrusion prevention and gateway antivirus scan traffic for known attacks and malware.",
          "<strong>Web filtering:</strong> block malicious, adult or time-wasting sites on staff and guest networks.",
          "<strong>Network segmentation:</strong> keep guest Wi-Fi, CCTV, PMS and office PCs apart.",
          "<strong>Secure remote access:</strong> VPN for staff and support partners instead of risky remote-desktop ports.",
          "<strong>Multiple internet links:</strong> load-balance and fail over between two providers automatically.",
          "<strong>Logs and reports:</strong> see who used what bandwidth, and keep records for compliance."
        ]
      },
      {
        "type": "h2",
        "text": "How to choose"
      },
      {
        "type": "p",
        "text": "Size the firewall on the throughput you need <em>with security features turned on</em>, not the headline number on the datasheet. Factor in the annual security subscription, which keeps threat signatures up to date; without it, a next-generation firewall quickly becomes just an expensive router."
      },
      {
        "type": "tip",
        "text": "Pair your firewall with endpoint protection and regular backups. No single device stops every attack, but layers together make your business a much harder target."
      }
    ]
  },
  {
    "slug": "wifi-7-hotels",
    "category": "News",
    "featured": false,
    "minutes": 4,
    "title": "Wi-Fi 7 is here: should hotels upgrade now?",
    "summary": "Wi-Fi 7 promises faster speeds and lower latency. Here is how to decide whether it is worth it for your property today.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Comp_lab_cables_20171121_131906.jpg/960px-Comp_lab_cables_20171121_131906.jpg",
    "body": [
      {
        "type": "p",
        "text": "Wi-Fi 7 (IEEE 802.11be) access points and devices are now on the market. Marketing headlines promise multi-gigabit speeds, but what matters for a hotel is whether guests and staff will notice the difference."
      },
      {
        "type": "h2",
        "text": "What is new in Wi-Fi 7"
      },
      {
        "type": "ul",
        "items": [
          "<strong>Wider channels:</strong> up to 320 MHz in the 6 GHz band, where it is permitted.",
          "<strong>Multi-Link Operation (MLO):</strong> devices can use more than one band at once for better reliability.",
          "<strong>4K-QAM:</strong> packs more data into each transmission at close range.",
          "<strong>Better handling of busy networks</strong>, useful in conference halls and dense room blocks."
        ]
      },
      {
        "type": "h2",
        "text": "The catch"
      },
      {
        "type": "p",
        "text": "Guests only benefit when their own phones and laptops support Wi-Fi 7, and many of its biggest gains depend on the 6 GHz band. Availability and rules for 6 GHz vary by country, so check the current regulatory status in India before planning around it. Your internet bandwidth and cabling also need to keep up — a Wi-Fi 7 access point on a congested 100 Mbps link will not feel faster."
      },
      {
        "type": "h2",
        "text": "Our recommendation"
      },
      {
        "type": "ul",
        "items": [
          "<strong>Building new or replacing failing Wi-Fi?</strong> Choose Wi-Fi 6E or Wi-Fi 7 and run Cat6A to access points so you are ready for the future.",
          "<strong>Current Wi-Fi 6 network working well?</strong> Upgrade bandwidth, coverage gaps and management first; plan Wi-Fi 7 in your next refresh cycle.",
          "<strong>Running Wi-Fi 4 or 5 (pre-2019)?</strong> An upgrade will make a noticeable difference to guest experience."
        ]
      },
      {
        "type": "tip",
        "text": "Before buying, ask for a coverage plan and a guest-experience target (for example, speed per room at peak). Specifications matter less than design."
      }
    ]
  },
  {
    "slug": "cloud-pms-migration",
    "category": "Project",
    "featured": false,
    "minutes": 5,
    "title": "Moving your PMS to the cloud without downtime",
    "summary": "A step-by-step approach to switching from an on-premise server to a cloud PMS while the hotel keeps running.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fiber_optic_cable_installation_%28rubin-20170124-101126%29.jpg/960px-Fiber_optic_cable_installation_%28rubin-20170124-101126%29.jpg",
    "body": [
      {
        "type": "p",
        "text": "Cloud property-management systems remove the need for an on-site server, make remote access easy and simplify upgrades. But a hotel cannot simply close for a day while the switch happens. The secret to a smooth migration is preparation."
      },
      {
        "type": "h2",
        "text": "1. Check your connectivity first"
      },
      {
        "type": "p",
        "text": "Once your PMS is in the cloud, the internet becomes critical. Install a second internet link from a different provider and a firewall that fails over automatically. Put routers, switches and front-desk PCs on UPS power."
      },
      {
        "type": "h2",
        "text": "2. Audit interfaces"
      },
      {
        "type": "p",
        "text": "List everything connected to your current PMS: POS, door locks, telephone billing, channel manager, accounting and IPTV. Confirm each one has a cloud-compatible interface, and plan any hardware changes in advance."
      },
      {
        "type": "h2",
        "text": "3. Clean and migrate data"
      },
      {
        "type": "ul",
        "items": [
          "Archive old guest profiles and close out stale folios before export.",
          "Run a trial migration and check reservations, rates, room types and balances.",
          "Agree on a cut-off time — usually after the night audit, when activity is lowest."
        ]
      },
      {
        "type": "h2",
        "text": "4. Train before go-live"
      },
      {
        "type": "p",
        "text": "Give front-office, reservations and accounts teams hands-on practice in a test environment. Print a one-page quick guide for the first week."
      },
      {
        "type": "h2",
        "text": "5. Go live with support on site"
      },
      {
        "type": "p",
        "text": "Have your IT partner and the PMS vendor available on site or on call for the first night audit and the first full day. Keep the old server read-only for a few weeks in case historical data needs to be checked."
      },
      {
        "type": "tip",
        "text": "Do not decommission the old server immediately. Back it up, keep it powered off but available, and only wipe it — securely — once the new system has run cleanly for a full month-end."
      }
    ]
  }
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
