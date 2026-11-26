// Key projects at RIDC, e-Government Authority, ordered strongest first.
const ridcProjects = [
  {
    name: "Flamingo",
    subtitle: "UCSAF management system",
    stack: [
      "Django",
      "Strawberry GraphQL",
      "Celery/Redis",
      "MinIO",
      "WeasyPrint",
      "Flutter",
      "Riverpod",
    ],
    bullets: [
      "One of the core backend developers. Built the research and development workflow end to end: submission windows, concept notes, proposals, committees, conflict-of-interest clearance, execution reports, findings and recommendations.",
      "Built role-based and mandatory access control with handover-based authorisation across finance, research, telecom projects, reports and audit. Built dashboards filterable by financial year and an NBS statistics integration through GovESB.",
      "Built both Flutter apps alone, Flamingo Internal (staff) and Flamingo External (partners, researchers), in English and Swahili. They include offline site inspections with GPS-tagged photo evidence that sync later. Shipped both to TestFlight.",
    ],
  },
  {
    name: "NishatiSafi",
    subtitle: "LPG gas subsidy and monitoring platform",
    stack: ["Flutter", "Provider", "GraphQL", "Bluetooth Low Energy"],
    bullets: [
      "Built the mobile app for EWURA-licensed gas distributors: stock requests, offers, orders and status tracking, using GraphQL with paginated, filterable lists.",
      "Integrated an LPG-2412 Bluetooth gas sensor to monitor cylinder gas levels, reverse-engineering its undocumented 10-byte data payload across 7 test scenarios. Prepared the App Store and Play Store submissions and fixed store policy flags (misleading claims, unneeded permissions).",
    ],
  },
  {
    name: "Gas Monitoring System",
    subtitle: "LPG cylinder monitoring app",
    stack: ["Flutter", "Provider", "GraphQL", "IoT"],
    bullets: [
      "Main developer of the Flutter app: onboarding, sign-in with OTP password reset, live cylinder gas levels with reusable gauge widgets, consumption stats, gas-level thresholds, IoT device registration, refills and suppliers, and a wallet.",
      "Prepared the Play Store release: signed app bundle, privacy policy and account-deletion policy.",
    ],
  },
  {
    name: "e-Mrejesho",
    subtitle: "government feedback app, leadership dashboards",
    stack: ["Flutter"],
    bullets: [
      "Built most of the leadership dashboards for presidential, ministerial and regional levels: GeoJSON region maps, demographic charts, word clouds and an AI-insights widget.",
      "Handled a Play Store rejection and re-release.",
    ],
  },
  {
    name: "NHIF mobile app",
    subtitle: "National Health Insurance Fund",
    stack: ["Flutter", "Riverpod", "Drift/SQLite", "Spring Boot"],
    bullets: [
      "Built offline-first GPS route tracking, OTP registration, a Tanzania region drill-down map picker and server-side search with debounce.",
      "Took it through App Store review and rejections (ATT tracking, user-generated content moderation). Integrated touchless fingerprint capture (BioPassID) with SourceAFIS matching on the backend.",
    ],
  },
  {
    name: "TwigaDrive",
    subtitle: "Twiga Cloud, branded Nextcloud client",
    stack: ["Kotlin", "Android", "Nextcloud"],
    bullets: [
      "Customised the open-source Nextcloud Android client into a branded product flavour, with in-app login, animated onboarding, floating bottom navigation and a Digital Wallet tab backed by a server app.",
    ],
  },
  {
    name: "Oxygen Kakakuona",
    subtitle: "RIDC messaging app",
    stack: ["Swift", "Element X iOS (Matrix)", "APNs", "Sygnal"],
    bullets: [
      "Customised the Element X iOS client into the messaging app now used at RIDC, with push notifications through APNs and a Sygnal gateway, and kept it synced with upstream.",
    ],
  },
  {
    name: "NHC mobile app",
    subtitle: "housing and estate management",
    stack: ["Flutter", "BLoC", "Provider", "GraphQL", "Hive"],
    bullets: [
      "Contributed to the Flutter app across sign-in, onboarding, user profiles and estate management: invalid-credential handling, a verification step, QR code scanning fixes and localisation.",
      "Handled store releases: Android 16 KB page-size compliance, forced updates for new versions, in-app account deletion to meet Apple's requirements, and the developer-mode device security check.",
    ],
  },
  {
    name: "Advertising Management System",
    stack: ["Django", "Strawberry GraphQL", "OAuth2", "Angular"],
    bullets: [
      "Built the backend: billboard inventory with flexible placement types, cart, orders, payments and bookings.",
      "Fixed N+1 query problems (select_related/prefetch_related) and added GraphQL multipart file uploads.",
    ],
  },
  {
    name: "SGR passenger app",
    subtitle: "parking and live train tracking",
    stack: ["Django", "Graphene GraphQL", "Flutter", "Provider", "Angular"],
    bullets: [
      "Built the backend parking module (Station → Parking → Plot → Slot → Booking → Payment) with race-safe slot allocation using select_for_update(), plus the Flutter app's parking module and a live train-tracking map with the SGR route, stations, real-time position and a speedometer.",
    ],
  },
  {
    name: "e-Mikutano",
    subtitle: "government meeting reservations",
    stack: ["Django", "GraphQL", "Redis", "Electron", "React"],
    bullets: [
      "Built backend features (Django signals, Redis caching, async GraphQL resolvers) and the Electron + React desktop app for macOS and Windows (Microsoft Store).",
    ],
  },
  {
    name: "JamboBarua",
    subtitle: "self-hosted email system",
    stack: ["Stalwart (Rust)", "JMAP", "Flutter", "Django", "Prometheus/Grafana"],
    bullets: [
      "Built a complete email system: Stalwart mail server compiled from source, JMAP webmail, a Flutter mail client, and a Django service that sends per-user push notifications (FCM/APNs) from mail server webhooks. Monitored it with Prometheus and Grafana.",
    ],
  },
];

export default ridcProjects;
