import ridcProjects from "./ridc-projects";

const experienceData = [
  {
    id: 1,
    title: "Full-Stack Developer",
    company:
      "Research, Innovation and Development Centre (RIDC), e-Government Authority (eGA), Dodoma",
    date: "Oct 2025 – Present",
    projects: ridcProjects,
    closing: [
      "Built a Keycloak single sign-on proof of concept across two Django backends and Flutter apps (Google login, TOTP two-factor authentication, LDAP federation) and presented it to stakeholders.",
      "Built GitLab CI/CD pipelines and systemd services on Ubuntu servers. Wrote official concept notes, SRS and SDD documents.",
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
