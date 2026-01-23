import { Article } from "./types";

export const articles: Article[] = [
  {
    id: "a-001",
    type: "article",
    category: "asia",
    slug: "asian-economic-outlook-2026",
    title: "Asian economic outlook brightens as exports rebound",
    summary:
      "Manufacturing hubs report stronger order books and recovery momentum.",
    publishedAt: "2026-01-22T08:00:00Z",
    coverImage: {
      src: "/images/asia/economy-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 400,
    },
    body: [
      {
        type: "paragraph",
        text: "Export-led growth is helping several economies return to pre-slowdown output.",
      },
      {
        type: "image",
        image: {
          src: "/images/asia/port-operations.jpg",
          width: 1200,
          height: 800,
          sizeKb: 280,
        },
        caption: "Port operations handle rising container volumes",
      },
      {
        type: "paragraph",
        text: "Policy support and reopening of services sectors underpin near-term forecasts.",
      },
    ],
  },
  {
    id: "a-002",
    type: "article",
    category: "asia",
    slug: "infrastructure-investment-across-asia",
    title: "Infrastructure investment surges across the region",
    summary:
      "Large-scale projects aim to modernize transport and energy systems.",
    publishedAt: "2026-01-20T07:30:00Z",
    coverImage: {
      src: "/images/asia/infrastructure-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 395,
    },
    body: [
      {
        type: "paragraph",
        text: "Governments are prioritizing connectivity to support long-term growth.",
      },
      {
        type: "image",
        image: {
          src: "/images/asia/rail-construction.jpg",
          width: 1200,
          height: 800,
          sizeKb: 265,
        },
        caption: "Construction of a regional rail corridor",
      },
      {
        type: "paragraph",
        text: "Private finance is being blended with public funds to accelerate timelines.",
      },
    ],
  },
  {
    id: "a-003",
    type: "article",
    category: "asia",
    slug: "education-reforms-tech-enabled-learning",
    title:
      "Education reforms focus on tech-enabled learning in several countries",
    summary:
      "Digital platforms expand access but require teacher training and infrastructure.",
    publishedAt: "2026-01-18T11:20:00Z",
    coverImage: {
      src: "/images/asia/education-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Programs emphasize blended learning and skills for a changing job market.",
      },
      {
        type: "image",
        image: {
          src: "/images/asia/classroom-tablet.jpg",
          width: 1200,
          height: 800,
          sizeKb: 240,
        },
        caption: "Students use tablets as part of a national pilot",
      },
      {
        type: "paragraph",
        text: "Challenges remain in reaching rural areas with reliable connectivity.",
      },
    ],
  },
  {
    id: "a-004",
    type: "article",
    category: "asia",
    slug: "urbanization-trends-and-housing-demand",
    title: "Urbanization trends boost demand for affordable housing",
    summary:
      "Cities face pressure to deliver sustainable, compact housing solutions.",
    publishedAt: "2026-01-16T09:00:00Z",
    coverImage: {
      src: "/images/asia/housing-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 382,
    },
    body: [
      {
        type: "paragraph",
        text: "Planners promote density and transit-oriented development to manage growth.",
      },
      {
        type: "image",
        image: {
          src: "/images/asia/highrise-development.jpg",
          width: 1200,
          height: 800,
          sizeKb: 270,
        },
        caption: "New mixed-use developments on the city fringe",
      },
      {
        type: "paragraph",
        text: "Policy tools include land pooling and public-private partnerships.",
      },
    ],
  },
  {
    id: "a-005",
    type: "article",
    category: "asia",
    slug: "agriculture-innovation-climate-smart-practices",
    title: "Agriculture innovation spreads with climate-smart practices",
    summary:
      "Farmers adopt technologies to boost yields while conserving resources.",
    publishedAt: "2026-01-14T14:40:00Z",
    coverImage: {
      src: "/images/asia/agriculture-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 378,
    },
    body: [
      {
        type: "paragraph",
        text: "Precision irrigation and seed improvements are improving resilience.",
      },
      {
        type: "image",
        image: {
          src: "/images/asia/precision-farming.jpg",
          width: 1200,
          height: 800,
          sizeKb: 255,
        },
        caption: "Sensors monitor soil moisture across a demonstration plot",
      },
      {
        type: "paragraph",
        text: "Extension services play a key role in spreading best practices.",
      },
    ],
  },
  {
    id: "a-006",
    type: "article",
    category: "asia",
    slug: "regional-security-dialogues-intensify",
    title: "Regional security dialogues intensify amid maritime tensions",
    summary:
      "Naval patrols and diplomacy proceed in parallel as stakeholders seek stability.",
    publishedAt: "2026-01-12T10:50:00Z",
    coverImage: {
      src: "/images/asia/security-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 392,
    },
    body: [
      {
        type: "paragraph",
        text: "Multilateral talks aim to establish rules for safe navigation and resource sharing.",
      },
      {
        type: "image",
        image: {
          src: "/images/asia/naval-patrol.jpg",
          width: 1200,
          height: 800,
          sizeKb: 300,
        },
        caption: "A patrol vessel during routine exercises",
      },
      {
        type: "paragraph",
        text: "Confidence-building measures are being proposed to reduce escalation risks.",
      },
    ],
  },
  {
    id: "a-007",
    type: "article",
    category: "asia",
    slug: "tourism-recovery-patterns-post-pandemic",
    title: "Tourism recovery shows uneven patterns across destinations",
    summary:
      "Some markets rebound quickly while others face lingering constraints.",
    publishedAt: "2026-01-10T07:15:00Z",
    coverImage: {
      src: "/images/asia/tourism-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 365,
    },
    body: [
      {
        type: "paragraph",
        text: "Domestic leisure travel is driving much of the near-term growth in arrivals.",
      },

      {
        type: "paragraph",
        text: "Investment in safety protocols and digital services supports visitor confidence.",
      },
    ],
  },
  {
    id: "a-008",
    type: "article",
    category: "asia",
    slug: "renewable-energy-projects-scale-up",
    title: "Renewable energy projects scale up across multiple countries",
    summary:
      "Solar and wind farms expand as costs fall and financing improves.",
    publishedAt: "2026-01-08T16:00:00Z",
    coverImage: {
      src: "/images/asia/renewables-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 405,
    },
    body: [
      {
        type: "paragraph",
        text: "Cross-border grid links are under discussion to distribute variable generation.",
      },

      {
        type: "paragraph",
        text: "Local content requirements aim to capture more value from projects.",
      },
    ],
  },
  {
    id: "a-009",
    type: "article",
    category: "asia",
    slug: "startups-funding-ecosystem-asia",
    title: "Startup funding ecosystem diversifies across the region",
    summary:
      "Early-stage investors increase activity while regional hubs compete for talent.",
    publishedAt: "2026-01-06T11:30:00Z",
    coverImage: {
      src: "/images/asia/startups-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 380,
    },
    body: [
      {
        type: "paragraph",
        text: "Sector-focused funds and accelerators are supporting niche innovation clusters.",
      },

      {
        type: "paragraph",
        text: "Talent mobility and university links remain central to scaling success.",
      },
    ],
  },
  {
    id: "a-010",
    type: "article",
    category: "asia",
    slug: "public-health-capacity-strengthening",
    title: "Public health capacity strengthening gains momentum",
    summary: "Countries invest in diagnostics, labs and surveillance networks.",
    publishedAt: "2026-01-04T09:45:00Z",
    coverImage: {
      src: "/images/asia/healthcare-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 399,
    },
    body: [
      {
        type: "paragraph",
        text: "Enhanced surveillance systems aim to detect outbreaks earlier and respond faster.",
      },

      {
        type: "paragraph",
        text: "Investments target both infrastructure and workforce development.",
      },
    ],
  },
  {
    id: "a-011",
    type: "article",
    category: "asia",
    slug: "digital-payments-adoption-accelerates",
    title: "Digital payments adoption accelerates across urban and rural areas",
    summary: "Fintech solutions increase efficiency and financial inclusion.",
    publishedAt: "2026-01-02T08:10:00Z",
    coverImage: {
      src: "/images/asia/fintech-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 376,
    },
    body: [
      {
        type: "paragraph",
        text: "Mobile wallets and QR payments are becoming standard for everyday transactions.",
      },

      {
        type: "paragraph",
        text: "Regulators balance innovation with consumer protection measures.",
      },
    ],
  },
  {
    id: "a-012",
    type: "article",
    category: "asia",
    slug: "cultural-festivals-boost-local-economies",
    title: "Cultural festivals boost local economies and tourism",
    summary:
      "Events draw visitors and support artisan livelihoods in smaller cities.",
    publishedAt: "2026-01-01T12:00:00Z",
    coverImage: {
      src: "/images/asia/festival-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 368,
    },
    body: [
      {
        type: "paragraph",
        text: "Coordinated marketing campaigns highlight heritage sites and local crafts.",
      },

      {
        type: "paragraph",
        text: "Small businesses report higher revenues during marquee events.",
      },
    ],
  },
  {
    id: "a-013",
    type: "article",
    category: "asia",
    slug: "water-management-innovations",
    title: "Water management innovations address scarcity in dry regions",
    summary: "Desalination, reuse and efficiency projects gain policy support.",
    publishedAt: "2025-12-30T10:30:00Z",
    coverImage: {
      src: "/images/asia/water-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 390,
    },
    body: [
      {
        type: "paragraph",
        text: "Public-private partnerships are funding large-scale reuse facilities.",
      },

      {
        type: "paragraph",
        text: "Resilience planning aims to secure supplies for agriculture and cities.",
      },
    ],
  },
  {
    id: "a-014",
    type: "article",
    category: "asia",
    slug: "regional-energy-cooperation",
    title:
      "Regional energy cooperation advances amid grid interconnection talks",
    summary:
      "Shared projects could lower costs and stabilize supply across borders.",
    publishedAt: "2025-12-28T09:15:00Z",
    coverImage: {
      src: "/images/asia/energy-cooperation-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 400,
    },
    body: [
      {
        type: "paragraph",
        text: "Discussions focus on cross-border transmission and joint renewables procurement.",
      },

      {
        type: "paragraph",
        text: "Stakeholders say harmonized rules are needed to unlock investment.",
      },
    ],
  },
  {
    id: "a-015",
    type: "article",
    category: "asia",
    slug: "labour-market-shifts-automation-impact",
    title: "Labour market shifts as automation changes job composition",
    summary: "Reskilling programs aim to prepare workers for evolving roles.",
    publishedAt: "2025-12-26T08:05:00Z",
    coverImage: {
      src: "/images/asia/automation-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 385,
    },
    body: [
      {
        type: "paragraph",
        text: "Manufacturing and services sectors are incorporating more automation to raise productivity.",
      },

      {
        type: "paragraph",
        text: "Education initiatives seek to bridge the skills gap for displaced workers.",
      },
    ],
  },
  {
    id: "ea-001",
    type: "article",
    category: "east-asia",
    slug: "east-asia-tech-policy-updates",
    title: "East Asia updates tech policies to foster innovation and security",
    summary: "New frameworks aim to balance openness with strategic controls.",
    publishedAt: "2026-01-22T09:00:00Z",
    coverImage: {
      src: "/images/east-asia/tech-policy-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 400,
    },
    body: [
      {
        type: "paragraph",
        text: "Policymakers are consulting industry groups on data localization and IP rules.",
      },

      {
        type: "paragraph",
        text: "The policy push aims to strengthen domestic capabilities in key sectors.",
      },
    ],
  },
  {
    id: "ea-002",
    type: "article",
    category: "east-asia",
    slug: "manufacturing-modernisation-east-asia",
    title: "Manufacturing modernisation accelerates across East Asia",
    summary:
      "Automation and quality upgrades drive competitiveness in export sectors.",
    publishedAt: "2026-01-20T13:20:00Z",
    coverImage: {
      src: "/images/east-asia/manufacturing-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 395,
    },
    body: [
      {
        type: "paragraph",
        text: "Firms invest in robotics and digital twins to improve throughput and reduce defects.",
      },

      {
        type: "paragraph",
        text: "Government incentives support capital upgrades and workforce retraining.",
      },
    ],
  },
  {
    id: "ea-003",
    type: "article",
    category: "east-asia",
    slug: "urban-environment-initiatives",
    title: "Urban environment initiatives target air quality and green spaces",
    summary: "Cities implement measures to reduce pollution and expand parks.",
    publishedAt: "2026-01-18T10:40:00Z",
    coverImage: {
      src: "/images/east-asia/urban-environment-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 388,
    },
    body: [
      {
        type: "paragraph",
        text: "Emission standards for heavy vehicles and industry are being tightened.",
      },

      {
        type: "paragraph",
        text: "Local initiatives integrate mobility and green infrastructure planning.",
      },
    ],
  },
  {
    id: "ea-004",
    type: "article",
    category: "east-asia",
    slug: "cross-border-research-collaboration",
    title: "Cross-border research collaboration strengthens in key fields",
    summary:
      "Universities and institutes join forces on AI, materials and biotech research.",
    publishedAt: "2026-01-16T08:10:00Z",
    coverImage: {
      src: "/images/east-asia/research-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 375,
    },
    body: [
      {
        type: "paragraph",
        text: "Shared facilities and talent exchanges are accelerating scientific output.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/lab-collaboration.jpg",
          width: 1200,
          height: 800,
          sizeKb: 255,
        },
        caption: "Researchers collaborate in a multidisciplinary lab",
      },
      {
        type: "paragraph",
        text: "Funding schemes encourage joint projects with industry partners.",
      },
    ],
  },
  {
    id: "ea-005",
    type: "article",
    category: "east-asia",
    slug: "supply-chain-clusters-upgrade-tech",
    title: "Supply-chain clusters upgrade technology to maintain lead times",
    summary:
      "Local suppliers adopt digital tracking and lean techniques to stay competitive.",
    publishedAt: "2026-01-14T07:55:00Z",
    coverImage: {
      src: "/images/east-asia/supply-chain-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 390,
    },
    body: [
      {
        type: "paragraph",
        text: "Traceability and quality control systems are being rolled out across suppliers.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/warehouse-automation.jpg",
          width: 1200,
          height: 800,
          sizeKb: 275,
        },
        caption: "Automated sorting improves fulfilment speed",
      },
      {
        type: "paragraph",
        text: "Clusters benefit from close supplier networks and shared training programs.",
      },
    ],
  },
  {
    id: "ea-006",
    type: "article",
    category: "east-asia",
    slug: "regional-transport-links-improve",
    title:
      "Regional transport links improve with new rail and port investments",
    summary:
      "Projects aim to lower logistics costs and boost intra-regional trade.",
    publishedAt: "2026-01-12T12:00:00Z",
    coverImage: {
      src: "/images/east-asia/transport-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 405,
    },
    body: [
      {
        type: "paragraph",
        text: "Direct connections reduce transit times for high-value goods.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/cargo-rail.jpg",
          width: 1200,
          height: 800,
          sizeKb: 290,
        },
        caption: "A new cargo rail link begins operations",
      },
      {
        type: "paragraph",
        text: "Private sector financing helps accelerate construction schedules.",
      },
    ],
  },
  {
    id: "ea-007",
    type: "article",
    category: "east-asia",
    slug: "culture-and-creative-industries-gain-support",
    title: "Culture and creative industries gain renewed policy support",
    summary:
      "Incentives aim to help creators scale and reach global audiences.",
    publishedAt: "2026-01-10T09:20:00Z",
    coverImage: {
      src: "/images/east-asia/culture-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Content export programs and co-production deals are being encouraged.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/film-festival.jpg",
          width: 1200,
          height: 800,
          sizeKb: 250,
        },
        caption: "A regional film festival showcases new works",
      },
      {
        type: "paragraph",
        text: "Digital platforms offer routes to monetization for independent creators.",
      },
    ],
  },
  {
    id: "ea-008",
    type: "article",
    category: "east-asia",
    slug: "financial-markets-stability-measures",
    title: "Financial markets see stability measures after volatility",
    summary:
      "Authorities introduce liquidity facilities and communication protocols.",
    publishedAt: "2026-01-08T11:45:00Z",
    coverImage: {
      src: "/images/east-asia/finance-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 395,
    },
    body: [
      {
        type: "paragraph",
        text: "Central banks coordinated steps to reassure markets and support credit flows.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/stock-exchange.jpg",
          width: 1200,
          height: 800,
          sizeKb: 285,
        },
        caption: "Traders monitor markets after policy announcements",
      },
      {
        type: "paragraph",
        text: "Observers say clearer forward guidance helped calm investor sentiment.",
      },
    ],
  },
  {
    id: "ea-009",
    type: "article",
    category: "east-asia",
    slug: "renewable-manufacturing-hubs-rise",
    title: "Renewable manufacturing hubs rise to meet global demand",
    summary:
      "Cell and blade manufacturing capacity expands in coastal provinces.",
    publishedAt: "2026-01-06T08:30:00Z",
    coverImage: {
      src: "/images/east-asia/renewable-manufacturing-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 412,
    },
    body: [
      {
        type: "paragraph",
        text: "Investment clusters aim to capture downstream value from project pipelines.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/solar-factory.jpg",
          width: 1200,
          height: 800,
          sizeKb: 300,
        },
        caption: "A factory producing solar components for export",
      },
      {
        type: "paragraph",
        text: "Supply chain localisation strategies shorten delivery times and costs.",
      },
    ],
  },
  {
    id: "ea-010",
    type: "article",
    category: "east-asia",
    slug: "public-transport-investment-city-centres",
    title: "Public transport investment reshapes city centres",
    summary: "New metros and bus rapid transit systems reduce commuting times.",
    publishedAt: "2026-01-04T07:05:00Z",
    coverImage: {
      src: "/images/east-asia/public-transport-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 380,
    },
    body: [
      {
        type: "paragraph",
        text: "Projects aim to improve access and reduce emissions from private vehicles.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/metro-station.jpg",
          width: 1200,
          height: 800,
          sizeKb: 260,
        },
        caption: "A modern metro station opening day crowd",
      },
      {
        type: "paragraph",
        text: "Integration with cycling and pedestrian networks supports first-mile access.",
      },
    ],
  },
  {
    id: "ea-011",
    type: "article",
    category: "east-asia",
    slug: "health-tech-innovation-hub",
    title: "Health-tech innovation hubs link startups with hospitals",
    summary:
      "Collaborations speed adoption of digital diagnostics and telemedicine.",
    publishedAt: "2026-01-02T10:10:00Z",
    coverImage: {
      src: "/images/east-asia/health-tech-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 390,
    },
    body: [
      {
        type: "paragraph",
        text: "Pilots demonstrate reduced wait times and improved chronic care management.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/telemedicine-session.jpg",
          width: 1200,
          height: 800,
          sizeKb: 270,
        },
        caption: "A clinician consults with a patient via telemedicine",
      },
      {
        type: "paragraph",
        text: "Data governance and interoperability remain central concerns for scale-up.",
      },
    ],
  },
  {
    id: "ea-012",
    type: "article",
    category: "east-asia",
    slug: "education-internationalisation-programmes",
    title:
      "Education internationalisation programmes attract students regionally",
    summary: "Universities expand exchange programs and vocational pathways.",
    publishedAt: "2025-12-31T09:50:00Z",
    coverImage: {
      src: "/images/east-asia/education-international-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 375,
    },
    body: [
      {
        type: "paragraph",
        text: "Scholarships and articulation agreements drive cross-border enrolments.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/international-students.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption: "Students gather at a campus international fair",
      },
      {
        type: "paragraph",
        text: "Vocational pathways respond to demand for practical, job-ready skills.",
      },
    ],
  },
  {
    id: "ea-013",
    type: "article",
    category: "east-asia",
    slug: "creative-economy-exports-grow",
    title: "Creative economy exports grow with film and games leading the way",
    summary:
      "Content production and gaming studios reach new international audiences.",
    publishedAt: "2025-12-29T08:35:00Z",
    coverImage: {
      src: "/images/east-asia/creative-economy-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Cross-border distribution deals are creating new revenue streams for creators.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/game-studio.jpg",
          width: 1200,
          height: 800,
          sizeKb: 255,
        },
        caption: "A game studio team works through a development sprint",
      },
      {
        type: "paragraph",
        text: "Incubators support monetization and international partnerships.",
      },
    ],
  },
  {
    id: "ea-014",
    type: "article",
    category: "east-asia",
    slug: "climate-adaptation-coastal-defences",
    title: "Coastal defences and nature-based solutions gain funding",
    summary:
      "Projects combine engineered barriers with restored wetlands to reduce risk.",
    publishedAt: "2025-12-27T07:25:00Z",
    coverImage: {
      src: "/images/east-asia/coastal-defence-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 402,
    },
    body: [
      {
        type: "paragraph",
        text: "Hybrid approaches aim to protect communities while preserving ecosystems.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/mangrove-restoration.jpg",
          width: 1200,
          height: 800,
          sizeKb: 280,
        },
        caption: "Mangrove restoration works alongside engineered structures",
      },
      {
        type: "paragraph",
        text: "Long-term maintenance and community engagement are essential for success.",
      },
    ],
  },
  {
    id: "ea-015",
    type: "article",
    category: "east-asia",
    slug: "innovation-finance-for-smaller-firms",
    title: "Innovation finance targets smaller firms to broaden growth",
    summary:
      "Credit lines and guarantee schemes help SMEs adopt new technologies.",
    publishedAt: "2025-12-25T06:10:00Z",
    coverImage: {
      src: "/images/east-asia/sme-finance-cover.png",
      width: 1600,
      height: 900,
      sizeKb: 388,
    },
    body: [
      {
        type: "paragraph",
        text: "Programs focus on early-stage capital and capacity building for SMEs.",
      },
      {
        type: "image",
        image: {
          src: "/images/east-asia/sme-workshop.jpg",
          width: 1200,
          height: 800,
          sizeKb: 250,
        },
        caption: "A training session for small business owners",
      },
      {
        type: "paragraph",
        text: "Linking firms to pilot projects helps de-risk technology adoption.",
      },
    ],
  },
  {
    id: "sg-001",
    type: "article",
    category: "singapore",
    slug: "singapore-smart-nation-data-initiatives",
    title: "Singapore advances smart nation data initiatives",
    summary:
      "Public services integrate data platforms for improved citizen outcomes.",
    publishedAt: "2026-01-23T09:00:00Z",
    coverImage: {
      src: "/images/singapore/smart-nation.png",
      width: 1600,
      height: 900,
      sizeKb: 410,
    },
    body: [
      {
        type: "paragraph",
        text: "New tools aim to enhance urban planning and resource allocation with real-time data.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/data-hub.jpg",
          width: 1200,
          height: 800,
          sizeKb: 285,
        },
        caption: "A civic data hub visualises city metrics",
      },
      {
        type: "paragraph",
        text: "Privacy safeguards and opt-in mechanisms are central to deployment plans.",
      },
    ],
  },
  {
    id: "sg-002",
    type: "article",
    category: "singapore",
    slug: "housing-policy-affordability-measures",
    title: "Housing policy tweaks aim to improve affordability",
    summary:
      "Measures target supply, financing and rental support for middle-income households.",
    publishedAt: "2026-01-21T08:40:00Z",
    coverImage: {
      src: "/images/singapore/housing.png",
      width: 1600,
      height: 900,
      sizeKb: 395,
    },
    body: [
      {
        type: "paragraph",
        text: "Authorities introduce incentives for brownfield redevelopment and urban renewal.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/housing-development.jpg",
          width: 1200,
          height: 800,
          sizeKb: 260,
        },
        caption: "A new residential precinct under construction",
      },
      {
        type: "paragraph",
        text: "Targeted support helps first-time buyers and long-term renters alike.",
      },
    ],
  },
  {
    id: "sg-003",
    type: "article",
    category: "singapore",
    slug: "financial-services-regulation-innovation",
    title: "Financial services regulation balances innovation and stability",
    summary:
      "Regulators pilot open finance while strengthening consumer safeguards.",
    publishedAt: "2026-01-19T07:20:00Z",
    coverImage: {
      src: "/images/singapore/finance.png",
      width: 1600,
      height: 900,
      sizeKb: 400,
    },
    body: [
      {
        type: "paragraph",
        text: "Sandbox programs continue to support fintech testing under supervision.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/fintech-hub.jpg",
          width: 1200,
          height: 800,
          sizeKb: 270,
        },
        caption: "A fintech co-working space hosts startups and regulators",
      },
      {
        type: "paragraph",
        text: "Collaboration with industry aims to accelerate safe product rollouts.",
      },
    ],
  },
  {
    id: "sg-004",
    type: "article",
    category: "singapore",
    slug: "public-transport-improvements",
    title: "Public transport improvements reduce peak congestion",
    summary: "Upgrades to signalling and fleet renewals improve reliability.",
    publishedAt: "2026-01-17T06:55:00Z",
    coverImage: {
      src: "/images/singapore/transport.png",
      width: 1600,
      height: 900,
      sizeKb: 385,
    },
    body: [
      {
        type: "paragraph",
        text: "Commuter experience improves as punctuality metrics rise across lines.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/new-train.jpg",
          width: 1200,
          height: 800,
          sizeKb: 255,
        },
        caption: "A new train set during its inaugural service",
      },
      {
        type: "paragraph",
        text: "Last-mile solutions are integrated with feeder bus and cycling networks.",
      },
    ],
  },
  {
    id: "sg-005",
    type: "article",
    category: "singapore",
    slug: "green-building-initiatives-expand",
    title: "Green building initiatives expand to meet sustainability goals",
    summary:
      "New incentives encourage retrofit and net-zero designs in commercial towers.",
    publishedAt: "2026-01-15T11:10:00Z",
    coverImage: {
      src: "/images/singapore/green-building.png",
      width: 1600,
      height: 900,
      sizeKb: 392,
    },
    body: [
      {
        type: "paragraph",
        text: "Building owners adopt energy efficiency standards and urban greening measures.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/green-rooftop.jpg",
          width: 1200,
          height: 800,
          sizeKb: 270,
        },
        caption: "A commercial rooftop garden reduces heat island effects",
      },
      {
        type: "paragraph",
        text: "Financing mechanisms help de-risk long-term retrofit investments.",
      },
    ],
  },
  {
    id: "sg-006",
    type: "article",
    category: "singapore",
    slug: "education-skills-retraining-schemes",
    title: "Skills retraining schemes expand to meet tech sector demand",
    summary:
      "Reskilling programs partner employers with institutes to close skills gaps.",
    publishedAt: "2026-01-13T09:35:00Z",
    coverImage: {
      src: "/images/singapore/education.png",
      width: 1600,
      height: 900,
      sizeKb: 378,
    },
    body: [
      {
        type: "paragraph",
        text: "Industry-led curricula fast-track learners into high-demand roles.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/skills-workshop.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption: "A cohort participates in an intensive training workshop",
      },
      {
        type: "paragraph",
        text: "Subsidies and placement guarantees support uptake among mid-career workers.",
      },
    ],
  },
  {
    id: "sg-007",
    type: "article",
    category: "singapore",
    slug: "startup-ecosystem-policy-support",
    title: "Startup ecosystem grows with targeted policy support",
    summary:
      "Seed grants and mentorship networks help early-stage companies scale.",
    publishedAt: "2026-01-11T08:05:00Z",
    coverImage: {
      src: "/images/singapore/startup-ecosystem.png",
      width: 1600,
      height: 900,
      sizeKb: 400,
    },
    body: [
      {
        type: "paragraph",
        text: "Collaboration spaces and investor matchmaking events are increasing deal flow.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/pitch-event.jpg",
          width: 1200,
          height: 800,
          sizeKb: 260,
        },
        caption: "Founders prepare for a demo day at an accelerator",
      },
      {
        type: "paragraph",
        text: "Cross-border programmes help startups test overseas expansion routes.",
      },
    ],
  },
  {
    id: "sg-008",
    type: "article",
    category: "singapore",
    slug: "climate-resilience-water-management",
    title: "Climate resilience plans prioritize water management and drainage",
    summary:
      "Upgrades to drainage and retention systems aim to reduce flood risk.",
    publishedAt: "2026-01-09T07:40:00Z",
    coverImage: {
      src: "/images/singapore/water-management.png",
      width: 1600,
      height: 900,
      sizeKb: 395,
    },
    body: [
      {
        type: "paragraph",
        text: "Urban design integrates natural water retention to improve storm resilience.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/drainage-upgrade.jpg",
          width: 1200,
          height: 800,
          sizeKb: 275,
        },
        caption: "Engineers survey a drainage enhancement project",
      },
      {
        type: "paragraph",
        text: "Community outreach educates residents on preparedness measures.",
      },
    ],
  },
  {
    id: "sg-009",
    type: "article",
    category: "singapore",
    slug: "arts-and-cultural-funding-boost",
    title: "Arts and cultural funding receives a boost to support local talent",
    summary:
      "Grants and venue subsidies aim to broaden public access and creative production.",
    publishedAt: "2026-01-07T10:55:00Z",
    coverImage: {
      src: "/images/singapore/arts.png",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Support targets both established institutions and grassroots collectives.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/performance-space.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption: "A performance space hosts a contemporary dance showcase",
      },
      {
        type: "paragraph",
        text: "Programming focuses on diverse voices and community engagement.",
      },
    ],
  },
  {
    id: "sg-010",
    type: "article",
    category: "singapore",
    slug: "sustainable-food-initiatives-urban-farming",
    title: "Sustainable food initiatives expand with urban farming pilots",
    summary:
      "Rooftop and vertical farms supply fresh produce to local markets.",
    publishedAt: "2026-01-05T06:50:00Z",
    coverImage: {
      src: "/images/singapore/urban-farming.png",
      width: 1600,
      height: 900,
      sizeKb: 382,
    },
    body: [
      {
        type: "paragraph",
        text: "Technology-enabled farms reduce water use and shorten supply chains.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/vertical-farm.jpg",
          width: 1200,
          height: 800,
          sizeKb: 260,
        },
        caption: "A vertical farm module in an industrial building",
      },
      {
        type: "paragraph",
        text: "Pilot results inform broader procurement for public institutions.",
      },
    ],
  },
  {
    id: "sg-011",
    type: "article",
    category: "singapore",
    slug: "healthcare-access-primary-care-initiatives",
    title: "Initiatives expand primary care access through community clinics",
    summary:
      "Community-based clinics aim to reduce hospital load and improve continuity.",
    publishedAt: "2026-01-03T09:15:00Z",
    coverImage: {
      src: "/images/singapore/primary-care.png",
      width: 1600,
      height: 900,
      sizeKb: 390,
    },
    body: [
      {
        type: "paragraph",
        text: "Integrated care models link clinics with social support services for chronic patients.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/community-clinic.jpg",
          width: 1200,
          height: 800,
          sizeKb: 255,
        },
        caption: "A community clinic offers extended services for residents",
      },
      {
        type: "paragraph",
        text: "Telehealth complements in-person care for follow-ups and monitoring.",
      },
    ],
  },
  {
    id: "sg-012",
    type: "article",
    category: "singapore",
    slug: "circular-economy-policies-waste-management",
    title: "Circular economy policies emphasise waste reduction and recycling",
    summary:
      "Incentives encourage product stewardship and resource-efficient design.",
    publishedAt: "2026-01-01T08:00:00Z",
    coverImage: {
      src: "/images/singapore/circular-economy.png",
      width: 1600,
      height: 900,
      sizeKb: 400,
    },
    body: [
      {
        type: "paragraph",
        text: "Industry collaborations pilot return schemes and material recovery facilities.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/recycling-facility.jpg",
          width: 1200,
          height: 800,
          sizeKb: 270,
        },
        caption: "A sorting line processes recyclable materials",
      },
      {
        type: "paragraph",
        text: "Policy targets waste-to-resource pathways to lower landfill reliance.",
      },
    ],
  },
  {
    id: "sg-013",
    type: "article",
    category: "singapore",
    slug: "community-safety-programmes-expand",
    title:
      "Community safety programmes expand to enhance neighbourhood resilience",
    summary:
      "Volunteer networks and smart monitoring bolster local response capabilities.",
    publishedAt: "2025-12-30T07:10:00Z",
    coverImage: {
      src: "/images/singapore/community-safety.png",
      width: 1600,
      height: 900,
      sizeKb: 375,
    },
    body: [
      {
        type: "paragraph",
        text: "Neighborhood schemes focus on preparedness, eldercare and rapid assistance.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/volunteer-training.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption: "Volunteers train in first-aid and community support skills",
      },
      {
        type: "paragraph",
        text: "Coordination with municipal services improves outcomes during incidents.",
      },
    ],
  },
  {
    id: "sg-014",
    type: "article",
    category: "singapore",
    slug: "arts-education-integrative-programmes",
    title: "Arts education integrates with STEM to foster creative skills",
    summary:
      "Cross-disciplinary programs encourage design thinking and innovation.",
    publishedAt: "2025-12-28T10:30:00Z",
    coverImage: {
      src: "/images/singapore/arts-education.png",
      width: 1600,
      height: 900,
      sizeKb: 380,
    },
    body: [
      {
        type: "paragraph",
        text: "Schools pilot maker spaces and collaborative curricula linking art and tech.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/maker-space.jpg",
          width: 1200,
          height: 800,
          sizeKb: 255,
        },
        caption: "Students prototype projects in a school maker space",
      },
      {
        type: "paragraph",
        text: "Educators report improvements in problem-solving and engagement metrics.",
      },
    ],
  },
  {
    id: "sg-015",
    type: "article",
    category: "singapore",
    slug: "green-finance-initiatives-bond-market",
    title:
      "Green finance initiatives strengthen corporate sustainability funding",
    summary:
      "Green bonds and sustainability-linked loans support emissions reduction projects.",
    publishedAt: "2025-12-26T09:55:00Z",
    coverImage: {
      src: "/images/singapore/green-finance.png",
      width: 1600,
      height: 900,
      sizeKb: 395,
    },
    body: [
      {
        type: "paragraph",
        text: "Issuers align frameworks with international taxonomies to attract global buyers.",
      },
      {
        type: "image",
        image: {
          src: "/images/singapore/green-bond-signing.jpg",
          width: 1200,
          height: 800,
          sizeKb: 275,
        },
        caption: "A corporate green bond issuance ceremony",
      },
      {
        type: "paragraph",
        text: "Market standards aim to increase transparency and impact measurement.",
      },
    ],
  },
  {
    id: "c-001",
    type: "article",
    category: "commentary",
    slug: "opinion-technology-and-democracy",
    title: "Opinion: Technology’s role in shaping modern democracies",
    summary:
      "The interplay between platforms, regulation and civic trust is evolving.",
    publishedAt: "2026-01-22T12:00:00Z",
    coverImage: {
      src: "/images/commentary/tech-democracy-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 360,
    },
    body: [
      {
        type: "paragraph",
        text: "Digital platforms have transformed how citizens access information and mobilise.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/social-platforms.jpg",
          width: 1200,
          height: 800,
          sizeKb: 240,
        },
        caption:
          "A montage of social media icons representing public discourse",
      },
      {
        type: "paragraph",
        text: "Maintaining openness while curbing misinformation requires careful policy design.",
      },
    ],
  },
  {
    id: "c-002",
    type: "article",
    category: "commentary",
    slug: "opinion-economics-of-climate-policy",
    title: "Opinion: The economics of practical climate policy",
    summary:
      "Designing incentives that align growth and sustainability is imperative.",
    publishedAt: "2026-01-20T11:30:00Z",
    coverImage: {
      src: "/images/commentary/climate-economics-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Carbon pricing, targeted subsidies and transition support can work in tandem.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/carbon-pricing.jpg",
          width: 1200,
          height: 800,
          sizeKb: 250,
        },
        caption:
          "A conceptual graph showing emissions trajectories under pricing",
      },
      {
        type: "paragraph",
        text: "Equity considerations must be built into mechanisms to avoid disproportionate impacts.",
      },
    ],
  },
  {
    id: "c-003",
    type: "article",
    category: "commentary",
    slug: "opinion-urban-planning-livability",
    title: "Opinion: Urban planning should prioritise livability over sprawl",
    summary:
      "Compact, mixed-use neighbourhoods deliver better social and environmental outcomes.",
    publishedAt: "2026-01-18T10:00:00Z",
    coverImage: {
      src: "/images/commentary/urban-planning-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 355,
    },
    body: [
      {
        type: "paragraph",
        text: "Investing in public space and transit creates vibrant, resilient communities.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/city-street.jpg",
          width: 1200,
          height: 800,
          sizeKb: 235,
        },
        caption: "A lively street with mixed uses and active façades",
      },
      {
        type: "paragraph",
        text: "Planners must integrate housing, mobility and green infrastructure strategies.",
      },
    ],
  },
  {
    id: "c-004",
    type: "article",
    category: "commentary",
    slug: "opinion-globalisation-and-resilience",
    title: "Opinion: Rethinking globalisation for resilience and fairness",
    summary:
      "Global networks can be both efficient and fragile; balancing the two is key.",
    publishedAt: "2026-01-16T09:20:00Z",
    coverImage: {
      src: "/images/commentary/globalisation-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 365,
    },
    body: [
      {
        type: "paragraph",
        text: "Diversification and regional cooperation can reduce systemic vulnerabilities.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/trade-network.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption: "A schematic of interconnected trade routes",
      },
      {
        type: "paragraph",
        text: "Policy should aim to preserve open markets while strengthening buffers.",
      },
    ],
  },
  {
    id: "c-005",
    type: "article",
    category: "commentary",
    slug: "opinion-future-of-work-policy-choices",
    title: "Opinion: Policy choices for the future of work",
    summary:
      "Training, mobility and social protection must adapt as automation rises.",
    publishedAt: "2026-01-14T08:10:00Z",
    coverImage: {
      src: "/images/commentary/future-of-work-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Reskilling and portable benefits can help workers transition between roles.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/skills-training.jpg",
          width: 1200,
          height: 800,
          sizeKb: 250,
        },
        caption: "A re-skilling workshop for mid-career professionals",
      },
      {
        type: "paragraph",
        text: "Public-private partnerships are central to scaling effective training programs.",
      },
    ],
  },
  {
    id: "c-006",
    type: "article",
    category: "commentary",
    slug: "opinion-education-and-inequality",
    title:
      "Opinion: Education reforms must tackle inequality from the ground up",
    summary:
      "Early childhood and community schooling are critical levers for equity.",
    publishedAt: "2026-01-12T07:00:00Z",
    coverImage: {
      src: "/images/commentary/education-inequality-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 360,
    },
    body: [
      {
        type: "paragraph",
        text: "Investing in early years yields long-term social and economic returns.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/early-education.jpg",
          width: 1200,
          height: 800,
          sizeKb: 240,
        },
        caption: "A community early-years classroom during activity time",
      },
      {
        type: "paragraph",
        text: "Equitable financing models can ensure access across income groups.",
      },
    ],
  },
  {
    id: "c-007",
    type: "article",
    category: "commentary",
    slug: "opinion-healthcare-system-reform",
    title: "Opinion: Healthcare reform needs to focus on prevention",
    summary:
      "Prevention and primary care reduce long-term costs and improve outcomes.",
    publishedAt: "2026-01-10T06:45:00Z",
    coverImage: {
      src: "/images/commentary/healthcare-reform-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 375,
    },
    body: [
      {
        type: "paragraph",
        text: "Shifting resources upstream to prevention can mitigate chronic disease burdens.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/health-promotion.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption:
          "A community health promotion event encouraging active lifestyles",
      },
      {
        type: "paragraph",
        text: "Policy should incentivize outcomes rather than service volumes.",
      },
    ],
  },
  {
    id: "c-008",
    type: "article",
    category: "commentary",
    slug: "opinion-urban-resilience-and-community",
    title: "Opinion: Urban resilience must centre community voices",
    summary:
      "Top-down projects risk missing local needs; co-design improves outcomes.",
    publishedAt: "2026-01-08T10:35:00Z",
    coverImage: {
      src: "/images/commentary/urban-resilience-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 365,
    },
    body: [
      {
        type: "paragraph",
        text: "Community engagement ensures interventions are context-appropriate and sustainable.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/community-meeting.jpg",
          width: 1200,
          height: 800,
          sizeKb: 240,
        },
        caption: "Residents participate in a neighbourhood planning session",
      },
      {
        type: "paragraph",
        text: "Local stewardship builds long-term maintenance and ownership.",
      },
    ],
  },
  {
    id: "c-009",
    type: "article",
    category: "commentary",
    slug: "opinion-energy-transition-equity",
    title: "Opinion: Ensuring an equitable energy transition",
    summary:
      "Transition pathways must include support for displaced workers and communities.",
    publishedAt: "2026-01-06T09:10:00Z",
    coverImage: {
      src: "/images/commentary/energy-transition-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 380,
    },
    body: [
      {
        type: "paragraph",
        text: "Policy measures can smooth re-employment and regional diversification.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/just-transition.jpg",
          width: 1200,
          height: 800,
          sizeKb: 250,
        },
        caption:
          "Retraining programs support workers transitioning to new sectors",
      },
      {
        type: "paragraph",
        text: "Inclusive planning reduces social disruption and strengthens public buy-in.",
      },
    ],
  },
  {
    id: "c-010",
    type: "article",
    category: "commentary",
    slug: "opinion-global-health-security",
    title: "Opinion: Strengthening global health security after recent shocks",
    summary:
      "A coordinated approach to surveillance and funding can prevent future crises.",
    publishedAt: "2026-01-04T08:50:00Z",
    coverImage: {
      src: "/images/commentary/global-health-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 370,
    },
    body: [
      {
        type: "paragraph",
        text: "Investments in labs and workforce are public goods that benefit all nations.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/epidemiology-lab.jpg",
          width: 1200,
          height: 800,
          sizeKb: 245,
        },
        caption: "Epidemiologists analyze data in a public health centre",
      },
      {
        type: "paragraph",
        text: "Sustained financing models are essential to avoid reactive funding cycles.",
      },
    ],
  },
  {
    id: "c-011",
    type: "article",
    category: "commentary",
    slug: "opinion-education-technology-balance",
    title: "Opinion: Balancing technology and traditional methods in education",
    summary:
      "Blended approaches can leverage the strengths of both digital and in-person teaching.",
    publishedAt: "2026-01-02T07:40:00Z",
    coverImage: {
      src: "/images/commentary/edtech-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 360,
    },
    body: [
      {
        type: "paragraph",
        text: "Tech enhances access but human mentorship remains vital for deep learning.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/blended-learning.jpg",
          width: 1200,
          height: 800,
          sizeKb: 240,
        },
        caption:
          "A blended classroom uses digital tools alongside teacher facilitation",
      },
      {
        type: "paragraph",
        text: "Policy should support infrastructure and teacher training alongside platforms.",
      },
    ],
  },
  {
    id: "c-012",
    type: "article",
    category: "commentary",
    slug: "opinion-transportation-policy-priorities",
    title: "Opinion: Priorities for transportation policy in growing cities",
    summary:
      "Policies should incentivize low-carbon modes and equitable access.",
    publishedAt: "2025-12-31T06:20:00Z",
    coverImage: {
      src: "/images/commentary/transport-policy-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 350,
    },
    body: [
      {
        type: "paragraph",
        text: "Investment in reliable public transport reduces congestion and emissions.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/bus-rapid-transit.jpg",
          width: 1200,
          height: 800,
          sizeKb: 230,
        },
        caption: "A bus rapid transit corridor in operation",
      },
      {
        type: "paragraph",
        text: "Integrated fare systems and last-mile solutions support modal shift.",
      },
    ],
  },
  {
    id: "c-013",
    type: "article",
    category: "commentary",
    slug: "opinion-cultural-investment-value",
    title: "Opinion: Cultural investment yields social and economic dividends",
    summary:
      "Arts funding supports identity, cohesion and creative industries growth.",
    publishedAt: "2025-12-29T11:05:00Z",
    coverImage: {
      src: "/images/commentary/culture-value-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 345,
    },
    body: [
      {
        type: "paragraph",
        text: "Cultural programs catalyse tourism and nurture local talent.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/local-theatre.jpg",
          width: 1200,
          height: 800,
          sizeKb: 235,
        },
        caption: "A community theatre production draws audiences",
      },
      {
        type: "paragraph",
        text: "Long-term support enables experimentation and global reach for creators.",
      },
    ],
  },
  {
    id: "c-014",
    type: "article",
    category: "commentary",
    slug: "opinion-data-governance-principles",
    title: "Opinion: Principles for trustworthy data governance",
    summary:
      "Transparency, accountability and inclusivity should underpin data policies.",
    publishedAt: "2025-12-27T09:45:00Z",
    coverImage: {
      src: "/images/commentary/data-governance-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 355,
    },
    body: [
      {
        type: "paragraph",
        text: "Clear rules and civic oversight help maintain public confidence in data use.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/data-ethics.jpg",
          width: 1200,
          height: 800,
          sizeKb: 240,
        },
        caption: "A panel discussion on ethics and technology policy",
      },
      {
        type: "paragraph",
        text: "Stakeholder consultation is crucial to balance innovation and rights.",
      },
    ],
  },
  {
    id: "c-015",
    type: "article",
    category: "commentary",
    slug: "opinion-infrastructure-investment-choices",
    title:
      "Opinion: Infrastructure investment choices should focus on resilience",
    summary:
      "Selecting projects that offer long-term resilience delivers higher returns.",
    publishedAt: "2025-12-25T08:30:00Z",
    coverImage: {
      src: "/images/commentary/infrastructure-resilience-cover.jpg",
      width: 1600,
      height: 900,
      sizeKb: 365,
    },
    body: [
      {
        type: "paragraph",
        text: "Prioritising multi-benefit projects boosts social and environmental outcomes.",
      },
      {
        type: "image",
        image: {
          src: "/images/commentary/bridge-renovation.jpg",
          width: 1200,
          height: 800,
          sizeKb: 250,
        },
        caption: "A resilient bridge project incorporating flood defenses",
      },
      {
        type: "paragraph",
        text: "Robust appraisal frameworks help identify investments with lasting value.",
      },
    ],
  },
];
