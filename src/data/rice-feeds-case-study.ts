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
  title: "Retail POS",
  subtitle: "Desktop Point-of-Sale & Inventory Management System",
  status: "In Development",
  role: "Full-Stack Developer & UI/UX Designer",
  category: "Desktop Application",
  overview:
    "Retail POS is a desktop application for rice and animal feed retailers who sell by the sack, by weight, or in bulk.",
  problem:
    "When stores track sales and stock on paper or in separate spreadsheets, staff can struggle to reconcile daily revenue and spot products that need restocking.",
  architecture: {
    summary:
      "The Electron desktop app uses React and TypeScript for the interface and Laravel and SQLite for product and sales data.",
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
        label: "Data & Logic",
        stack: "Laravel, SQLite",
        purpose:
          "Manages product records, inventory levels, and sales transactions.",
      },
    ],
  },
  responsibilities: [
    "Designed the desktop layout and information hierarchy for store counter readability.",
    "Implemented the React and TypeScript interface covering overview metrics, revenue trend views, and inventory status panels.",
    "Integrated Laravel and SQLite to manage product and transaction records.",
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
      title: "Revenue Trends",
      detail:
        "A revenue chart helps store owners compare sales across days and identify busy periods.",
    },
  ],
  workflowSectionNote:
    "Below are three key workflow focal areas from the verified desktop interface capture. Additional multi-screen cashier checkout captures are intentionally omitted until those views are finalized.",
  screenshot: {
    src: "/images/rice-and-feeds-pos.png",
    alt: "Retail POS desktop interface showing sales KPIs, revenue chart, and inventory status",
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
      challenge: "Helping cashiers spot low stock during a busy shift",
      approach:
        "Placed low-stock alerts alongside current inventory levels so cashiers can see which products need restocking without leaving the dashboard.",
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
