export interface CaseStudyAnnotation {
  step: string;
  title: string;
  area: string;
  detail: string;
}

export interface CaseStudyChallenge {
  challenge: string;
  approach: string;
}

export const RICE_FEEDS_CASE_STUDY = {
  slug: "rice-and-feeds-pos",
  title: "Rice & Feeds POS",
  subtitle: "Offline-First Desktop Point-of-Sale & Inventory Management System",
  status: "In Development",
  role: "Full-Stack Developer & UI/UX Designer",
  category: "Desktop Application",
  overview:
    "Rice & Feeds POS (GrainFlow) is an offline-first desktop application designed for rice and animal feed retailers that handle daily sack-based, fractional-weight, and bulk transactions without relying on a constant internet connection.",
  problem:
    "Small retail and wholesale grain stores often track sales and remaining sack inventory manually on paper or disconnected spreadsheets, making daily revenue reconciliation, fast checkout, and low-stock monitoring error-prone — especially in locations with intermittent connectivity.",
  architecture: {
    summary:
      "Built as an Electron desktop shell hosting a React and TypeScript interface paired with Laravel and SQLite local persistence where implemented.",
    layers: [
      {
        label: "Desktop UI Layer",
        stack: "React, TypeScript, Vite",
        purpose:
          "Responsive cashier dashboard, sales metrics cards, daily revenue visualization, and inventory stock views.",
      },
      {
        label: "Desktop Runtime",
        stack: "Electron",
        purpose:
          "Packages the web interface into a standalone local desktop application for store counters.",
      },
      {
        label: "Local Data & Logic",
        stack: "Laravel, SQLite",
        purpose:
          "Structured product/inventory models, sales recording, and offline-first local database storage.",
      },
    ],
  },
  responsibilities: [
    "Designed the desktop layout and information hierarchy for store counter readability.",
    "Implemented the React and TypeScript interface covering overview metrics, revenue trend views, and inventory status panels.",
    "Integrated local SQLite and Laravel data workflows for offline product and transaction handling where implemented.",
  ],
  features: [
    {
      title: "Cashier & Sales Overview",
      detail:
        "Summarizes daily revenue, transaction counts, and quick operational status in a single high-contrast desktop view.",
    },
    {
      title: "Inventory & Stock Monitoring",
      detail:
        "Tracks available rice and feed inventory items and surfaces low-stock visibility before items run out.",
    },
    {
      title: "Offline-First Local Storage",
      detail:
        "Uses SQLite locally so store operations continue reliably even when internet connectivity drops.",
    },
  ],
  workflowSectionNote:
    "Below are three key workflow focal areas from the verified desktop interface capture. Additional multi-screen cashier checkout captures are intentionally omitted until those views are finalized.",
  screenshot: {
    src: "/images/rice-and-feeds-pos.png",
    alt: "GrainFlow Rice & Feeds POS desktop interface showing sales KPIs, revenue chart, and inventory status",
    width: 1018,
    height: 521,
  },
  annotations: [
    {
      step: "01",
      title: "Daily Sales & Cashier KPIs",
      area: "Top Summary Cards",
      detail:
        "Surfaces total sales, active transaction volume, and immediate store performance metrics so staff can verify shift totals at a glance.",
    },
    {
      step: "02",
      title: "Revenue & Checkout Activity Trend",
      area: "Primary Chart Panel",
      detail:
        "Visualizes sales performance over time to help the store owner compare busy days and track daily retail/wholesale cash flow.",
    },
    {
      step: "03",
      title: "Inventory & Stock Alert Status",
      area: "Inventory Overview Panel",
      detail:
        "Highlights current stock levels across rice and feed products so restocking decisions happen before popular items run out.",
    },
  ] satisfies readonly CaseStudyAnnotation[],
  challenges: [
    {
      challenge: "Keeping POS and inventory data usable without reliable internet",
      approach:
        "Structured the application around local SQLite persistence inside an offline-first Electron + Laravel setup so counter operations do not block on network availability.",
    },
    {
      challenge: "Preventing dense retail numbers from overwhelming the counter UI",
      approach:
        "Separated high-frequency daily KPIs, visual revenue trends, and stock status into distinct cards with clear hierarchy and dark-surface contrast.",
    },
  ] satisfies readonly CaseStudyChallenge[],
  currentStatusNote:
    "Currently in active development — core dashboard metrics, inventory structure, and desktop UI shell are implemented, with ongoing refinement of full end-to-end cashier checkout and receipt workflows.",
} as const;
