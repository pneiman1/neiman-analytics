/**
 * Copy and structure for the Platforms and Industries sections.
 *
 * Kept as data so the index pages, the detail pages and the nav all read from
 * one place. Industry order is the order of emphasis: Dynamics 365
 * manufacturing on Fabric first, then healthcare, hospitality, retail,
 * financial services, venue events, and the landing-depth industries last.
 */

export type Compliance = "hipaa" | "glba" | "pci_out_of_scope" | "standard";

export type DemoLink = {
  label: string;
  href: string;
  /** "preview" = the next-generation demo on a staging host; "live" = the current public demo. */
  kind: "preview" | "live";
  note?: string;
};

export type Industry = {
  slug: string;
  name: string;
  /** Short label for cards and the index. */
  tagline: string;
  /** "full" pages carry every section; "landing" pages are shorter. */
  depth: "full" | "landing";
  platforms: ("Databricks" | "Microsoft Fabric")[];
  buyer: string;
  problem: string[];
  hero: { title: string; body: string; outputs: string[] };
  /** What else ships in the industry package, beyond the hero analytic. */
  includes?: string[];
  documents?: { body: string; types: string[] };
  compliance: Compliance;
  /** Product brand that becomes a subscription after launch, if any. */
  product?: string;
  demos: DemoLink[];
  /** Source systems we connect to first. */
  sources: string[];
  /** Show the "ML and AI you can measure" section on this industry page. */
  mlQuality?: boolean;
  /** A flagship operational app inside the package, with its own demo link. */
  spotlight?: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    question?: string;
    href: string;
    linkLabel: string;
  };
};

export const COMPLIANCE: Record<
  Compliance,
  { label: string; summary: string; points: string[] }
> = {
  hipaa: {
    label: "HIPAA",
    summary:
      "Built for protected health information. Patient data is identified, masked and audited from the moment it lands.",
    points: [
      "Patient identifiers and clinical fields are tagged as protected health information when they are loaded, not after.",
      "Anyone without clinical access sees masked values; the underlying record never leaves your environment.",
      "Every query against patient data is written to an audit table you own.",
      "Production runs on a workspace with the cloud provider's enhanced security and compliance controls switched on, under your Business Associate Agreement.",
    ],
  },
  glba: {
    label: "GLBA",
    summary:
      "Built for customer financial information. Personal data is masked by default and each team sees only the rows it is entitled to.",
    points: [
      "Names, account numbers, tax IDs and contact details are tagged as personal information when they are loaded.",
      "Values are masked unless a role explicitly needs them; row filters restrict branches, regions or books of business.",
      "Access to customer data is logged and reviewable for your safeguards program.",
    ],
  },
  pci_out_of_scope: {
    label: "Kept out of PCI scope",
    summary:
      "Card numbers never enter the platform, so your analytics stay outside the scope of a PCI audit.",
    points: [
      "Only a payment token, card brand, last four digits and amount are kept.",
      "Every load is checked for anything that looks like a full card number. If one appears, the load stops before it is stored.",
      "Guest names, emails and phone numbers are tagged and masked.",
    ],
  },
  standard: {
    label: "Standard data protection",
    summary:
      "Personal data is tagged and masked wherever it exists, with role-based access and an audit trail.",
    points: [
      "Employee, contact and customer details are tagged and masked by default.",
      "Access is granted by role and reviewed with you.",
      "Changes to data and access are logged.",
    ],
  },
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "manufacturing-distribution",
    name: "Manufacturing & Distribution",
    tagline: "Dynamics 365 Finance & Operations on Microsoft Fabric",
    depth: "full",
    platforms: ["Microsoft Fabric", "Databricks"],
    buyer:
      "CFOs, COOs and supply-chain leaders at manufacturers and distributors running Dynamics 365 Finance & Operations, who have Power BI already and want one trusted set of numbers behind it.",
    problem: [
      "Sales, purchasing, inventory and the ledger live in hundreds of Finance & Operations tables, and the reports built on them disagree.",
      "On-time-in-full is argued about every month because nobody measures it the same way twice.",
      "Inventory is either too high to fund or too thin to ship, and the data to balance the two is a week old by the time it is assembled.",
    ],
    hero: {
      title: "On-time-in-full and inventory optimisation",
      body: "OTIF measured at the order line against the promised date and quantity, broken out by customer, item, site and warehouse — next to the stock position that caused the miss. Reorder points and safety stock are recommended per item and site from actual demand variability and supplier lead times.",
      outputs: [
        "OTIF by customer, item, site and carrier, with the reason for each miss",
        "Days of supply, slow-moving and excess stock, by legal entity",
        "Recommended reorder points and safety stock per item and warehouse",
        "Supplier on-time and partial-receipt rates",
      ],
    },
    includes: [
      "Dynamics 365 Finance & Operations connected through Fabric Link — no custom export jobs, no load on the production database",
      "Star schemas for sales, purchasing, inventory, production, the general ledger and receivables/payables aging, across legal entities",
      "Direct Lake reporting in Power BI: Executive, Sales, Purchasing, Inventory & OTIF, Finance P&L and AR/AP Aging",
      "A plain-English assistant that answers questions from the reporting layer, read-only",
      "Dev, Test and Prod workspaces with automated promotion between them",
    ],
    documents: {
      body: "Vendor paperwork that never makes it into the ERP cleanly is read automatically and turned into rows you can match against purchase orders and receipts.",
      types: ["Vendor invoices", "Vendor statements", "Purchase orders"],
    },
    compliance: "standard",
    product: "Forge",
    demos: [
      {
        label: "Forge",
        href: "https://forge.neimananalytics.com",
        kind: "preview",
        note: "Forge, our manufacturing and distribution product, built on Microsoft Fabric. A first look while the full demo is finished.",
      },
    ],
    sources: [
      "Dynamics 365 Finance & Operations (Fabric Link)",
      "Business Central",
      "SQL Server",
      "Supplier portals and file drops",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    tagline: "Specialty and aesthetic practices",
    depth: "full",
    platforms: ["Databricks"],
    buyer:
      "Practice owners, operations directors and finance leads at multi-provider specialty and aesthetic practices.",
    problem: [
      "Patients who should be back for their next treatment quietly don't return, and nobody notices until revenue dips.",
      "Provider performance, marketing channels and no-shows are tracked in separate systems that never line up.",
      "Billing packets and records requests arrive as PDFs and are keyed in by hand.",
    ],
    hero: {
      title: "Rebooking and patient retention",
      body: "Every patient scored for the likelihood they rebook on schedule, with the overdue list ranked by value and handed to the front desk. Retention is broken out by provider, service line and the channel the patient came from.",
      outputs: [
        "Patients due and overdue for their next visit, ranked by risk and value",
        "Rebooking and retention rates by provider and service",
        "No-show risk on upcoming appointments",
        "Channel attribution from first visit to lifetime value",
      ],
    },
    includes: [
      "Executive, provider, patient and marketing views",
      "Plain-English questions over your own data, with the answer's sources shown",
      "An assistant that drafts the narrative for the monthly owners' meeting",
    ],
    documents: {
      body: "Medical-legal records and intake forms are read automatically. Each field is extracted with a confidence score and a pointer to the page it came from; anything uncertain goes to a review queue before it counts.",
      types: ["Medical-legal records", "Patient intake forms"],
    },
    compliance: "hipaa",
    product: "Regimen",
    demos: [
      {
        label: "Regimen",
        href: "https://regimen.neimananalytics.com/executive",
        kind: "live",
        note: "The current public Regimen demo.",
      },
      {
        label: "Regimen, next version",
        href: "https://regimen-next.neimananalytics.com",
        kind: "preview",
        note: "Dashboards, AI Canvas, chat and document review.",
      },
    ],
    sources: [
      "Practice-management and EHR exports",
      "Scheduling systems",
      "Marketing and call-tracking platforms",
      "Records and intake PDFs",
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    tagline: "Restaurants, coffee and breweries",
    depth: "full",
    platforms: ["Databricks"],
    buyer:
      "Owners and operators of restaurant groups, coffee roasters with cafés, and breweries with taprooms.",
    problem: [
      "Labor is scheduled from habit, not from the covers you are actually going to serve.",
      "Menu decisions are made on sales volume alone, without the margin behind each item.",
      "Production yield and inventory are reconciled by hand at month end, if at all.",
    ],
    hero: {
      title: "Labor-versus-covers forecast and menu engineering",
      body: "Covers forecast by location, day and daypart, set against scheduled labor so you can see over- and under-staffed shifts before they happen. Every menu item placed on the popularity-versus-margin grid, so you know what to promote, reprice or drop.",
      outputs: [
        "Forecast covers and recommended labor hours by shift",
        "Labor cost as a share of sales, by location and daypart",
        "Menu items classed by popularity and contribution margin",
        "For producers: yield loss by stage and inventory from raw to finished",
      ],
    },
    includes: [
      "Yield for coffee roasters and cafés: extraction yield, roast loss and three-state inventory",
      "Barrel for breweries: fermenter capacity, loss by stage and excise reconciliation",
      "Plain-English questions over sales, labor and inventory",
    ],
    compliance: "pci_out_of_scope",
    product: "Yield and Barrel",
    demos: [
      {
        label: "Yield",
        href: "https://yield.neimananalytics.com/overview",
        kind: "live",
        note: "The current public Yield demo, for coffee.",
      },
      {
        label: "Barrel",
        href: "https://barrel.neimananalytics.com/overview",
        kind: "live",
        note: "The current public Barrel demo, for beer.",
      },
      {
        label: "Yield, next version",
        href: "https://yield-next.neimananalytics.com",
        kind: "preview",
        note: "Dashboards, AI Canvas and chat.",
      },
      {
        label: "Barrel, next version",
        href: "https://barrel-next.neimananalytics.com",
        kind: "preview",
        note: "Dashboards, AI Canvas and chat.",
      },
    ],
    sources: [
      "Point-of-sale systems",
      "Scheduling and payroll",
      "Inventory and production logs",
      "Supplier invoices",
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    tagline: "Multi-store and specialty retail",
    depth: "full",
    platforms: ["Databricks"],
    buyer:
      "Merchandising, operations and finance leaders at multi-store and specialty retailers.",
    problem: [
      "Stores run out of the items that sell and sit on the ones that don't.",
      "Shrink is discovered at the annual count, long after anything can be done about it.",
      "Store, category and buyer reports are each built from a different extract.",
    ],
    hero: {
      title: "Demand forecast and shrink",
      body: "Demand forecast by item, store and week, with seasonality and promotions built in, turned into replenishment suggestions. Shrink tracked continuously by store and category, with unusual patterns flagged as they happen rather than at the next count.",
      outputs: [
        "Item-by-store demand forecast and suggested order quantities",
        "Out-of-stock and overstock risk by store",
        "Shrink by store, category and cause, with anomalies flagged",
        "Sell-through and margin by category and buyer",
      ],
    },
    compliance: "pci_out_of_scope",
    product: "Shelf",
    demos: [
      {
        label: "Shelf",
        href: "https://shelf.neimananalytics.com",
        kind: "preview",
        note: "Dashboards, AI Canvas and chat over a sample multi-store retailer.",
      },
    ],
    sources: [
      "Point-of-sale systems",
      "Inventory and replenishment",
      "E-commerce platforms",
      "Loss-prevention logs",
    ],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    tagline: "Banks, credit unions and lenders",
    depth: "full",
    platforms: ["Databricks"],
    buyer:
      "Heads of lending, member experience and risk at community banks, credit unions and specialty lenders.",
    problem: [
      "Members and customers leave before anyone sees the signs.",
      "Delinquency shows up on the report after the payment is already missed.",
      "Statements and loan files arrive as documents and are re-keyed by hand.",
    ],
    hero: {
      title: "Churn and delinquency early warning",
      body: "Every account scored for the risk it closes or moves its balances elsewhere, and every loan scored for the risk it becomes delinquent, weeks before it happens. Each score comes with the signals behind it, so a relationship manager knows what to say.",
      outputs: [
        "Accounts at risk of attrition, ranked by relationship value",
        "Loans at risk of delinquency, with the leading signals",
        "Deposit and balance trends by branch and segment",
        "Portfolio views by product, vintage and region",
      ],
    },
    documents: {
      body: "Bank statements and loan documents are read automatically and turned into structured records with a confidence score for each field. Low-confidence fields go to a review queue before they reach underwriting.",
      types: ["Bank statements", "Loan documents"],
    },
    compliance: "glba",
    product: "Teller",
    demos: [
      {
        label: "Teller",
        href: "https://teller.neimananalytics.com",
        kind: "preview",
        note: "Teller, our product for banks and credit unions. Dashboards, AI Canvas, chat and document review over a sample credit union.",
      },
    ],
    sources: [
      "Core banking exports",
      "Loan origination and servicing",
      "Digital banking activity",
      "Statements and loan files",
    ],
  },
  {
    slug: "venue-events",
    name: "Venues & Events",
    tagline: "Arenas, ballparks and event venues",
    depth: "full",
    platforms: ["Databricks"],
    buyer:
      "Venue operations, food-and-beverage and revenue leaders at arenas, ballparks and event venues.",
    problem: [
      "Concession stands are staffed and stocked the same way whatever the event, the weather or the attendance.",
      "Ticketing, point-of-sale and staffing data are reviewed separately, after the event.",
      "Waste and lost sales are both invisible until the season is over.",
    ],
    hero: {
      title: "Concessions demand forecast",
      body: "Demand forecast by stand, item and period of the event, driven by the opponent or act, day of week, weather and expected attendance. It turns into prep quantities and staffing levels for each stand before the gates open.",
      outputs: [
        "Forecast sales by stand, item and event period",
        "Recommended prep and staffing per stand",
        "Per-capita spend by event type and section",
        "Waste and stock-out tracking against forecast",
      ],
    },
    compliance: "pci_out_of_scope",
    product: "Gate",
    demos: [
      {
        label: "Gate",
        href: "https://gate.neimananalytics.com",
        kind: "preview",
        note: "Gate, our product for venues. Dashboards, AI Canvas and chat over a sample ballpark season.",
      },
    ],
    sources: [
      "Ticketing platforms",
      "Concession point-of-sale",
      "Staffing and scheduling",
      "Weather and event calendars",
    ],
    mlQuality: true,
    spotlight: {
      eyebrow: "Beer Cart Ops",
      title: "Roaming carts, sent where the demand is.",
      body: "Roaming beer carts sell the most when they are in the right sections at the right moment, and a cart that runs dry mid-inning is lost revenue. Beer Cart Ops forecasts demand for every section, inning by inning, and turns it into a dispatch and restock plan your concessions team can act on during the game.",
      points: [
        "Beer demand forecast for every section and every inning, using attendance by section, weather, the score, the opponent and promotions such as dollar-beer nights",
        "A cart dispatch plan each inning: which cart goes to which section, weighing expected sales against running out and walking time",
        "A keg restock plan each inning, so carts are refilled before they run dry rather than after",
        "Live replay of a game, inning by inning, showing how the forecast and the plan change as the game unfolds",
        "A concessions copilot that answers in plain English, with the forecast numbers and the reasoning behind each recommendation",
      ],
      question: "Where should carts go next inning?",
      href: "https://gate.neimananalytics.com",
      linkLabel: "See Beer Cart Ops in Gate",
    },
  },
  {
    slug: "consumer-goods",
    name: "Consumer Goods",
    tagline: "Brands selling through retail",
    depth: "landing",
    platforms: ["Databricks"],
    buyer:
      "Revenue-management, trade-marketing and finance leaders at consumer brands selling through retail partners.",
    problem: [
      "Trade spend is one of the largest lines on the P&L and the hardest to prove.",
      "Retailer sell-through, shipments and promotion calendars never sit in one place.",
    ],
    hero: {
      title: "Promotion uplift and ROI",
      body: "Each promotion measured against the baseline it displaced, by retailer, item and week, so the next calendar is built on what actually paid back.",
      outputs: [
        "Incremental volume and margin per promotion",
        "Return on trade spend by retailer and mechanic",
        "Baseline demand by item and account",
      ],
    },
    compliance: "standard",
    product: "Endcap",
    demos: [
      {
        label: "Endcap",
        href: "https://endcap.neimananalytics.com",
        kind: "preview",
        note: "Endcap, our product for consumer brands. A first look at the sample data.",
      },
    ],
    sources: [
      "ERP shipments",
      "Retailer point-of-sale feeds",
      "Promotion calendars",
    ],
  },
  {
    slug: "insurance",
    name: "Insurance",
    tagline: "Agencies, brokers and MGAs",
    depth: "landing",
    platforms: ["Databricks"],
    buyer:
      "Principals and operations leaders at insurance agencies, brokers and managing general agents.",
    problem: [
      "Lost business is found at renewal, when it is too late to save.",
      "Carrier performance is judged on anecdotes rather than placement, retention and service data.",
      "Claims, applications and loss runs arrive as forms and PDFs.",
    ],
    hero: {
      title: "Lost-business retention and carrier scorecard",
      body: "Every policy scored for renewal risk ahead of its date, and every carrier scored on placement, retention, commission and service, side by side.",
      outputs: [
        "Policies at risk of non-renewal, ranked by premium",
        "Carrier scorecard by line of business",
        "Retention and new business by producer",
      ],
    },
    documents: {
      body: "Claims, ACORD applications and loss runs are read automatically, with low-confidence fields routed to a review queue.",
      types: ["Claims", "ACORD forms", "Loss runs"],
    },
    compliance: "glba",
    product: "Binder",
    demos: [
      {
        label: "Binder",
        href: "https://binder.neimananalytics.com",
        kind: "preview",
        note: "Binder, our product for insurance agencies. A first look at the sample data.",
      },
    ],
    sources: [
      "Agency management systems",
      "Carrier download feeds",
      "Claims and loss-run documents",
    ],
  },
];

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}

export type Platform = {
  slug: string;
  name: string;
  /** Short label for cards. */
  tagline: string;
  intro: string;
  /** The platform's lead use case, shown first. */
  lead?: { title: string; body: string; points: string[]; industry: string };
  pillars: { title: string; body: string }[];
  industries: string[];
  /** Show the "ML and AI you can measure" section on this platform page. */
  mlQuality?: boolean;
};

export const PLATFORMS: Platform[] = [
  {
    slug: "fabric",
    name: "Microsoft Fabric",
    tagline: "Dynamics 365 Finance & Operations, reported in Power BI",
    intro:
      "For organisations already on Microsoft 365, Dynamics 365 and Power BI. Your Finance & Operations data lands in Fabric without custom exports, is modelled once, and is reported in Power BI with no import refreshes to babysit.",
    lead: {
      title: "Dynamics 365 Finance & Operations, end to end",
      body: "The flagship Fabric build: manufacturing and distribution analytics straight from Finance & Operations, ready for the CFO and the warehouse floor alike.",
      points: [
        "Fabric Link brings Finance & Operations tables into your lakehouse continuously, with deletes and updates handled automatically",
        "Cleaned, conformed star schemas for sales, purchasing, inventory, production, the general ledger and AR/AP aging, across legal entities",
        "On-time-in-full and inventory optimisation as the headline analytic",
        "Direct Lake semantic model: Power BI reads the lakehouse directly, so reports are current without scheduled imports",
        "Executive, Sales, Purchasing, Inventory & OTIF, Finance P&L and AR/AP Aging reports",
      ],
      industry: "manufacturing-distribution",
    },
    pillars: [
      {
        title: "Lakehouse, bronze to gold",
        body: "Raw data is kept as it arrived, cleaned into typed and de-duplicated tables, then shaped into business-ready star schemas. All of it is driven by configuration, so adding a table is a line of metadata, not a new pipeline.",
      },
      {
        title: "Dev, Test and Prod",
        body: "Separate workspaces for each stage. Every change is reviewed, tested and promoted automatically; nothing is edited by hand in production.",
      },
      {
        title: "Monitoring and capacity",
        body: "Pipeline runs, refreshes and capacity usage are monitored centrally, and the capacity is sized and paused to keep your Fabric bill predictable.",
      },
      {
        title: "Ask the data",
        body: "A read-only assistant answers plain-English questions from the reporting layer and shows the numbers it used. Microsoft's own Fabric data agent can be enabled alongside it.",
      },
    ],
    industries: ["manufacturing-distribution"],
  },
  {
    slug: "databricks",
    name: "Databricks",
    tagline: "The primary platform for every industry package",
    intro:
      "Our primary platform. One governed lakehouse in your own cloud account, with industry packages that bring the data model, the analytics, the dashboards and the AI on day one instead of month six.",
    pillars: [
      {
        title: "Governed from the first load",
        body: "Unity Catalog holds every table, column tag, mask and permission in one place. Personal, health and financial data are tagged and masked as they land, with an audit trail you own.",
      },
      {
        title: "Lakehouse, bronze to gold",
        body: "Source data is kept as it arrived, cleaned and conformed into shared customer, product, location and calendar dimensions, then modelled for each industry. Configuration-driven, so new sources are onboarded in days.",
      },
      {
        title: "Dashboards and plain-English questions",
        body: "AI/BI dashboards for every industry package, and Genie spaces so your team can ask questions in plain English and get answers from governed data.",
      },
      {
        title: "AI Canvas and chat",
        body: "Describe the chart you want and it appears, built from your own tables with read-only, row-limited queries. Chat answers come with the sources they used. In your deployment the language model runs inside your Databricks account, so data stays in your tenant.",
      },
      {
        title: "Document intelligence",
        body: "PDFs and scanned forms are parsed and extracted with Databricks AI Functions. Every field carries a confidence score and a citation back to the page; low-confidence fields go to a review queue.",
      },
      {
        title: "Shipped like software",
        body: "Everything is deployed with Databricks Asset Bundles through automated CI/CD, to development, demo and your production workspace. Scheduled jobs, data-quality checks and alerts are part of the build.",
      },
    ],
    industries: [
      "manufacturing-distribution",
      "healthcare",
      "hospitality",
      "retail",
      "financial-services",
      "venue-events",
      "consumer-goods",
      "insurance",
    ],
    mlQuality: true,
  },
];

export function getPlatform(slug: string) {
  return PLATFORMS.find((p) => p.slug === slug);
}

/** "ML and AI you can measure": how models and AI features are kept honest. */
export const ML_QUALITY = {
  eyebrow: "ML and AI you can measure",
  title: "Models and AI you can check, not just trust.",
  intro:
    "Every forecast, every AI answer and every extracted field is scored, tracked and shown to you. Quality is measured on every change and visible in the app, so you can see how well the system is doing instead of taking it on faith.",
  pillars: [
    {
      label: "01",
      title: "A managed model lifecycle",
      body: "Every model is tracked and versioned in MLflow on Databricks, so you can see exactly what is running and how it was built.",
      points: [
        "Every training run recorded: the data, the settings, the accuracy and what drove each prediction",
        "A current champion and a challenger for each model, versioned in Unity Catalog",
        "A challenger is promoted only when it beats the champion on a backtest against past data",
        "Retrained weekly on the latest data",
        "Drift monitoring on the inputs and the predictions, so a model going stale is flagged before it misleads anyone",
      ],
    },
    {
      label: "02",
      title: "Evals on every change",
      body: "The AI features are tested the way the code is. Each change is scored automatically against a fixed set of questions and documents with known answers before it can ship.",
      points: [
        "Plain-English questions: is the query it writes correct, and does it return the right numbers?",
        "Document extraction: accuracy field by field and document type by document type, and whether low-confidence flags land on the fields that are actually wrong",
        "Assistant answers: judged automatically for correctness, for being grounded in your data, for relevance and for safety",
        "A change that lowers any quality score by more than 5 points can't ship",
      ],
    },
    {
      label: "03",
      title: "Quality dashboards in every app",
      body: "Every app includes a Model & AI Quality view, in plain language, for the people who rely on the numbers.",
      points: [
        "Model accuracy over time, on backtests and on live results",
        "Drift status for every model",
        "Champion versus challenger, and why the current model is the one in use",
        "Eval scores by area, with the trend",
        "Plain summaries of recent AI answers",
      ],
    },
  ],
};

/** How every engagement is delivered, on either platform. */
export const DELIVERY = [
  {
    title: "Automated pipelines",
    body: "Data moves from your source systems to reports on a schedule, with retries, run logs and data-quality checks at every stage. No spreadsheets in the middle.",
  },
  {
    title: "CI/CD",
    body: "Every change is version-controlled, reviewed and tested, then promoted from development to test to production automatically. Nothing is edited by hand in production.",
  },
  {
    title: "Monitoring",
    body: "Failed runs, late data and quality issues raise alerts before your team opens a report. Cloud spend is tracked alongside.",
  },
  {
    title: "A delivery board you can see",
    body: "Every piece of work is on a shared delivery board: what is planned, in progress and done, with acceptance criteria. You get a short written update on a regular cadence.",
  },
];

/** The engagement ladder. */
export const TIERS = [
  {
    step: "01",
    name: "Assessment",
    body: "Two to three weeks. We map your source systems, agree the questions that matter, check data quality and leave you with a costed plan — useful whether or not we build it.",
  },
  {
    step: "02",
    name: "Platform Launch",
    body: "Your lakehouse, governance, pipelines and the industry package stood up in your own cloud account, with dashboards, AI Canvas and chat on your data.",
  },
  {
    step: "03",
    name: "Managed Ops",
    body: "We run it: monitoring, fixes, new sources and reports, and cost control, on a monthly plan with a visible delivery board.",
  },
  {
    step: "04",
    name: "Subscriptions",
    body: "For practices and operators who want the product without the platform project: Regimen for healthcare, Yield for coffee, Barrel for breweries, Shelf for retail, Teller for banks and credit unions, Gate for venues, Forge for manufacturers and distributors, Endcap for consumer brands and Binder for insurance agencies.",
  },
];
