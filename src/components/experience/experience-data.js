const experienceData = [
  {
    id: 1,
    title: "Full-Stack Developer",
    company:
      "Research, Innovation and Development Centre (RIDC), e-Government Authority (eGA), Dodoma",
    date: "Oct 2025 – Present",
    groups: [
      {
        heading: "Flamingo, UCSAF's management system",
        items: [
          "One of the core backend developers (500+ commits) on Django, Strawberry GraphQL, Celery/Redis, MinIO and WeasyPrint. Built the research and development workflow end to end: submission windows, concept notes, proposals, committees, conflict-of-interest clearance, execution reports, findings and recommendations.",
          "Built role-based and mandatory access control with handover-based authorisation across finance, research, telecom projects, reports and audit. Also built dashboards filterable by financial year, and an NBS statistics integration through GovESB.",
          "Built both Flutter apps alone, Flamingo Internal (staff) and Flamingo External (partners), with Riverpod, GraphQL and English/Swahili. They include offline site inspections with GPS-tagged photo evidence that sync later, and a researcher submission flow. Shipped both to TestFlight.",
        ],
      },
      {
        heading: "Mobile apps",
        items: [
          "e-Mrejesho (Flutter): built most of the mobile app's leadership dashboards (196 commits) for presidential, ministerial and regional levels. They show GeoJSON region maps, demographic charts, word clouds and an AI-insights widget. Handled a Play Store rejection and re-release.",
          "TwigaDrive (Twiga Cloud), Android: customised the Nextcloud client in Kotlin as a branded product flavour, with in-app login, animated onboarding, a floating bottom navigation and a Digital Wallet tab backed by a server app.",
          "Built a national health insurance app (Flutter and Spring Boot) with offline-first GPS route tracking (Drift/SQLite), OTP registration and a region drill-down map picker. Built an LPG subsidy app with a Bluetooth Low Energy gas sensor, reverse-engineering its 10-byte data payload.",
          "Took several apps through App Store review and its rejections (ATT, content moderation, misleading claims). Customised the Element X iOS (Matrix) client into Oxygen Kakakuona, the messaging app now used at RIDC, with APNs push through a Sygnal gateway. Also built an Electron and React desktop app for macOS and Windows.",
        ],
      },
      {
        heading: "Backend, identity and infrastructure",
        items: [
          "e-Mikutano (government meeting reservations): backend features using Django signals, Redis caching and async GraphQL resolvers. Separately, designed a station parking booking system (Station → Plot → Slot → Booking → Payment) with race-safe slot allocation using select_for_update().",
          "Built the backend of an advertising management system (Django, Strawberry GraphQL, OAuth2, Angular), covering billboard inventory, cart, orders, payments and bookings. Fixed its N+1 query problems and added GraphQL multipart uploads.",
          "Built a Keycloak single sign-on proof of concept across two Django backends and Flutter apps, with Google login, TOTP two-factor authentication and LDAP federation, and presented it to stakeholders. Wrote official concept notes, SRS and SDD documents.",
          "Built a self-hosted email system (Stalwart mail server, JMAP webmail, Flutter client, Django push service) monitored with Prometheus and Grafana, plus GitLab CI/CD pipelines on Ubuntu servers.",
            ],
      },
    ],
  },
  {
    id: 2,
    title: "Full-Stack Developer Intern (Industrial Practical Training)",
    company: "Telesoft Enterprises, Dodoma",
    date: "Jul 2024 – Oct 2024",
    responsibilities: [
      "Built React and Tailwind CSS frontends for an internal business system, connected to a Django backend through GraphQL and REST APIs, working in an agile team.",
    ],
  },
  {
    id: 3,
    title: "IT Support Specialist",
    company: "Office of the Regional Commissioner for Dodoma, Dodoma",
    date: "Jul 2023 – Oct 2023",
    responsibilities: [
      "Handled support tickets, diagnosed hardware, software and network faults, and set up workstations and user accounts.",
    ],
  },
];

export default experienceData;
